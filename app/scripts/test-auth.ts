// node --test scripts/test-auth.ts. All HTTP is intercepted, including Supabase Auth.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { test } from 'node:test';

import { http } from '../src/api/client.ts';
import { createAccount, type IdentityProvider } from '../src/auth/account.ts';
import { failureMessage } from '../src/auth/failures.ts';
import { chunkedStorage } from '../src/auth/storage.ts';

function keychain() {
  const values = new Map<string, string>();
  const store = {
    async getItemAsync(key: string) { return values.get(key) ?? null; },
    async setItemAsync(key: string, value: string) {
      assert.match(key, /^[\w.-]+$/);
      assert.ok(Buffer.byteLength(value) <= 2048);
      assert.ok(value.isWellFormed());
      values.set(key, value);
    },
    async deleteItemAsync(key: string) { values.delete(key); },
  };
  return { values, store, storage: chunkedStorage(store) };
}

test('SecureStore round trips UTF-8 across launches, shrinks and removes only this key', async () => {
  const { values, store, storage } = keychain();
  const long = 'a'.repeat(2047) + '🍎é'.repeat(1500);
  await storage.setItem('session', long);
  assert.ok(values.size > 4);
  const next = chunkedStorage(store);
  assert.equal(await next.getItem('session'), long);
  await next.setItem('session', 'short');
  assert.equal(await next.getItem('session'), 'short');
  assert.ok(![...values.values()].some(v => v.includes('🍎')));
  await next.setItem('session-user', 'other');
  await next.removeItem('session');
  assert.equal(await next.getItem('session'), null);
  assert.equal(await next.getItem('session-user'), 'other');
  await next.removeItem('session-user');
  assert.equal(values.size, 0);
});

test('a failed rotation leaves the old session intact and a missing chunk fails closed', async t => {
  const { values, store, storage } = keychain();
  await storage.setItem('session', 'original');
  const write = store.setItemAsync;
  t.mock.method(store, 'setItemAsync', async (key: string, value: string) => {
    if (value.includes('!')) throw new Error('interrupted');
    await write(key, value);
  });
  await assert.rejects(storage.setItem('session', 'a'.repeat(5000) + '!'), /interrupted/);
  assert.equal(await storage.getItem('session'), 'original');
  await storage.setItem('session', 'b'.repeat(5000));
  const chunk = [...values].find(([, value]) => value.includes('bbb'));
  assert.ok(chunk);
  values.delete(chunk[0]);
  assert.equal(await storage.getItem('session'), null);
  await storage.removeItem('session');
  assert.equal(values.size, 0);
});

test('nonce exchange, token refresh, revocation and deletion against an offline Supabase transport', async t => {
  const { storage, values } = keychain();
  const requests: { path: string; body: any; token: string | null; method: string }[] = [];
  let deleted = false;
  process.env.EXPO_PUBLIC_API_URL = 'https://server.invalid';
  t.mock.method(globalThis, 'fetch', async (input: string, init: RequestInit) => {
    const path = new URL(input).pathname;
    const body = init.body && JSON.parse(String(init.body));
    requests.push({ path, body, token: new Headers(init.headers).get('Authorization'), method: init.method! });
    if (path === '/auth/v1/logout') return Response.json({ message: 'offline' }, { status: 400 });
    if (path === '/auth/v1/otp') return Response.json({});
    if (path === '/auth/v1/token' || path === '/auth/v1/verify') {
      const source = body.refresh_token ? 'rotated' : body.provider ?? 'email';
      return Response.json({
        access_token: 'access-' + source, refresh_token: 'refresh', expires_in: source === 'google' ? 1 : 3600,
        token_type: 'bearer', user: { id: 'member', email: 'guest@example.org', user_metadata: { value: 'x'.repeat(4100) } },
      });
    }
    if (path === '/api/account') return Response.json({ ok: deleted });
    if (path === '/guest') return Response.json({});
    throw new Error('Unexpected request ' + path);
  });
  let revoked = false;
  const provider: IdentityProvider = {
    nonce: () => 'abc',
    // Node supplies the digest bytes in place of CryptoKit. Check the actual
    // hex encoding and both sides of the exchange against the SHA-256 vector.
    sha256: raw => [...createHash('sha256').update(raw).digest()],
    async authorize(name, digest) {
      assert.equal(digest, 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
      return { token: name + '-token', appleUserID: name === 'apple' ? 'apple-id' : undefined };
    },
    async isRevoked(id) { return revoked && id === 'apple-id'; },
    async signOut() {},
  };
  const account = createAccount('https://auth.invalid', 'anon', storage, provider);
  let current: string | null = null;
  const unsubscribe = account.observe(user => { current = user?.id ?? null; });
  t.after(async () => { unsubscribe(); await account.setActive(false); });
  await http.get('/guest', () => null);
  assert.equal(requests.at(-1)?.token, null);
  for (const name of ['apple', 'google'] as const) {
    await account.signIn(name);
    assert.deepEqual(requests.at(-1)?.body, {
      provider: name, id_token: name + '-token', nonce: 'abc', gotrue_meta_security: {},
    });
    assert.equal(current, 'member');
    await http.get('/guest', () => null);
    assert.equal(requests.at(-1)?.token, name === 'google' ? 'Bearer access-rotated' : 'Bearer access-apple');
    await account.signOut();
    assert.equal(current, null);
    assert.equal(values.size, 0);
    await http.get('/guest', () => null);
    assert.equal(requests.at(-1)?.token, null);
  }
  await account.signIn('apple');
  await account.setActive(false);
  await account.setActive(true);
  assert.equal(current, 'member');
  revoked = true;
  await account.setActive(true);
  assert.equal(current, null);
  assert.equal(values.size, 0);
  assert.ok(!requests.some(r => r.method === 'DELETE'));
  // A process killed between local logout and provider cleanup can leave a
  // revoked Apple ID behind. It must never sign an email account out.
  await storage.setItem('kristy.auth.appleUserID', 'apple-id');
  await account.sendCode('guest@example.org');
  assert.equal(requests.at(-1)?.body.create_user, true);
  await account.verifyCode('guest@example.org', '012345');
  assert.equal(requests.at(-1)?.body.type, 'email');
  assert.equal(requests.at(-1)?.body.token, '012345');
  await account.setActive(true);
  assert.equal(current, 'member');
  const before = requests.length;
  await assert.rejects(account.deleteAccount('delete now'));
  assert.equal(requests.length, before);
  await assert.rejects(account.deleteAccount('delete'));
  assert.equal(current, 'member');
  assert.deepEqual(requests.at(-1), {
    path: '/api/account', method: 'DELETE', token: 'Bearer access-email', body: undefined,
  });
  deleted = true;
  await account.deleteAccount(' DELETE ');
  assert.equal(current, null);
  assert.equal(values.size, 0);
  assert.ok(!requests.some(r => r.path.includes('trial')));
});

test('cancellation is quiet and provider configuration, resend and verification failures stay distinct', () => {
  assert.equal(failureMessage('apple', { code: 'ERR_REQUEST_CANCELED' }), null);
  assert.match(failureMessage('apple', { message: 'Unacceptable audience in id_token' })!, /set up/);
  assert.match(failureMessage('google', { code: 'provider_disabled' })!, /Google account/);
  assert.match(failureMessage('email', { code: 'otp_expired', status: 403 })!, /expired/);
  assert.match(failureMessage('email', { code: 'signup_disabled', message: 'Signups are disabled' })!, /No Kristy/);
  assert.match(failureMessage('email', { status: 429 })!, /Too many codes/);
  assert.match(failureMessage('email', {
    code: 'over_email_send_rate_limit', status: 429, message: 'only after 37 seconds',
  })!, /still works for an hour.*37 seconds/);
});
