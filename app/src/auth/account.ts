import { createClient } from '@supabase/supabase-js';

import { http, setTokenProvider } from '../api/client.ts';
import type { SessionStorage } from './storage.ts';

export type AccountUser = { id: string; email?: string };
export type Provider = 'apple' | 'google';
export type IdentityProvider = {
  nonce(): string;
  sha256(value: string): number[];
  authorize(provider: Provider, digest: string): Promise<{ token: string; appleUserID?: string } | null>;
  isRevoked(appleUserID: string): Promise<boolean>;
  signOut(): Promise<void>;
};

export function confirmed(text: string) {
  return text.trim().toLowerCase() === 'delete';
}

// Only Supabase Auth speaks to Supabase. Kristy's own API owns account deletion.
export function createAccount(url: string, key: string, storage?: SessionStorage, native?: IdentityProvider) {
  const { auth } = createClient(url, key, {
    auth: { storage, persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
  });
  const appleKey = 'kristy.auth.appleUserID';

  setTokenProvider(async () => {
    try {
      const { data } = await auth.getSession();
      return data.session?.access_token ?? null;
    } catch {
      return null;
    }
  });

  function observe(update: (user: AccountUser | null) => void) {
    const { data } = auth.onAuthStateChange(async (event, session) => {
      const user = session?.user;
      update(user ? { id: user.id, email: user.email } : null);
      if (event === 'SIGNED_OUT') {
        // No calls back into Supabase from its notification handler.
        const results = await Promise.allSettled([storage?.removeItem(appleKey), native?.signOut()]);
        if (results.some(r => r.status === 'rejected')) console.warn('Provider sign-out did not complete');
      }
    });
    return () => data.subscription.unsubscribe();
  }

  async function signOut() {
    // Local scope clears this device before trying the network revocation.
    await auth.signOut({ scope: 'local' });
  }

  async function setActive(active: boolean) {
    if (!active) return auth.stopAutoRefresh();
    await auth.startAutoRefresh();
    const id = await storage?.getItem(appleKey);
    if (!id || !native) return;
    if ((await native.isRevoked(id)) && (await storage?.getItem(appleKey)) === id) {
      await signOut();
    }
  }

  async function signIn(provider: Provider) {
    if (!native) throw new Error('Native sign-in unavailable');
    const nonce = native.nonce();
    const digest = native.sha256(nonce).map(byte => byte.toString(16).padStart(2, '0')).join('');
    const credential = await native.authorize(provider, digest);
    if (!credential) return; // Dismissed the system sheet.
    const { error } = await auth.signInWithIdToken({ provider, token: credential.token, nonce });
    if (error) {
      if (provider === 'google') await native.signOut();
      throw error;
    }
    // Apple's identifier is only for checking revocation, never an account key.
    if (credential.appleUserID) await storage?.setItem(appleKey, credential.appleUserID);
    else await storage?.removeItem(appleKey);
  }

  async function sendCode(email: string) {
    const { error } = await auth.signInWithOtp({ email, options: { shouldCreateUser: true } });
    if (error) throw error;
  }

  async function verifyCode(email: string, token: string) {
    const { data, error } = await auth.verifyOtp({ type: 'email', email, token });
    if (error) throw error;
    if (!data.session) throw new Error('No session');
    await storage?.removeItem(appleKey);
  }

  async function deleteAccount(text: string) {
    if (!confirmed(text)) throw new Error('Confirmation required');
    await http.delete('/api/account', raw => {
      if (!raw || typeof raw !== 'object' || !('ok' in raw) || raw.ok !== true) {
        throw new Error('Deletion not confirmed');
      }
    });
    await signOut();
  }

  return { observe, setActive, signIn, sendCode, verifyCode, signOut, deleteAccount };
}
