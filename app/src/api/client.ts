// kristy-ios Networking/APIClient.swift + APIError.swift: the one place that speaks HTTP to the
// Kristy server. No grocery knowledge here.
// Pure TS (no react-native import) so node scripts and tests use this exact file.

export type APIError =
  | { kind: 'softGate'; reason: string }
  | { kind: 'rateLimited'; message: string | null }
  | { kind: 'readGated'; limit: number | null }
  | { kind: 'unauthorized' }
  | { kind: 'notFound' }
  | { kind: 'badRequest'; code: string | null }
  | { kind: 'server'; status: number; message: string | null }
  | { kind: 'decoding'; path: string; underlying: string }
  | { kind: 'transport'; message: string };

export class APIFailure extends Error {
  readonly error: APIError;
  constructor(error: APIError) {
    super(error.kind);
    this.error = error;
  }
}

/** The server's own sentence, when it wrote one for the shopper (APIError.refusalLine). */
export function refusalLine(e: unknown): string | null {
  if (!(e instanceof APIFailure)) return null;
  const err = e.error;
  if (err.kind === 'rateLimited' || err.kind === 'server') return err.message;
  return null;
}

// Auth is a capability, not a branch: read at call time, null for a guest, header absent.
type TokenProvider = () => Promise<string | null> | string | null;
let tokenProvider: TokenProvider = () => null;
export function setTokenProvider(provider: TokenProvider): void {
  tokenProvider = provider;
}

// Literal form on purpose: Expo inlines only `process.env.EXPO_PUBLIC_*` written out in full.
function baseURL(): string {
  const url = process.env.EXPO_PUBLIC_API_URL;
  if (!url) throw new APIFailure({ kind: 'transport', message: 'EXPO_PUBLIC_API_URL is not set' });
  return url.replace(/\/+$/, '');
}

type Envelope = { gate?: unknown; reason?: unknown; message?: unknown; limit?: unknown; error?: unknown };
const str = (v: unknown): string | null => (typeof v === 'string' ? v : null);

// Order is load-bearing (APIClient.throwIfEnvelopeIsAFailure): a soft gate arrives at 200, and
// is read only on 2xx so a 429 keeps the message the server wrote.
function throwIfFailure(body: unknown, status: number): void {
  const env: Envelope = body && typeof body === 'object' ? (body as Envelope) : {};
  if (env.gate === true && status >= 200 && status < 300) {
    throw new APIFailure({ kind: 'softGate', reason: str(env.reason) ?? 'limit' });
  }
  if (status >= 200 && status < 300) return;
  if (status === 401 || status === 403) throw new APIFailure({ kind: 'unauthorized' });
  if (status === 402) {
    throw new APIFailure({ kind: 'readGated', limit: typeof env.limit === 'number' ? env.limit : null });
  }
  if (status === 404) throw new APIFailure({ kind: 'notFound' });
  if (status === 429) throw new APIFailure({ kind: 'rateLimited', message: str(env.message) });
  if (status === 400) throw new APIFailure({ kind: 'badRequest', code: str(env.error) });
  throw new APIFailure({ kind: 'server', status, message: str(env.message) });
}

async function send<T>(
  method: 'GET' | 'POST' | 'DELETE',
  path: string,
  decode: (raw: unknown, path: string) => T,
  body?: unknown,
): Promise<T> {
  const headers: Record<string, string> = { Accept: 'application/json' };
  const token = await tokenProvider();
  if (method === 'DELETE' && !token) throw new APIFailure({ kind: 'unauthorized' });
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  let res: Response;
  try {
    res = await fetch(baseURL() + path, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (e) {
    if (e instanceof APIFailure) throw e;
    // Offline, DNS, or a browser CORS refusal: all arrive as a TypeError with no response.
    throw new APIFailure({ kind: 'transport', message: e instanceof Error ? e.message : String(e) });
  }

  const text = await res.text();
  let raw: unknown = null;
  try {
    raw = text ? JSON.parse(text) : null;
  } catch {
    raw = null;
  }
  throwIfFailure(raw, res.status);
  try {
    return decode(raw, path);
  } catch (e) {
    throw new APIFailure({ kind: 'decoding', path, underlying: e instanceof Error ? e.message : String(e) });
  }
}

export const http = {
  delete: <T>(path: string, decode: (raw: unknown, path: string) => T) => send('DELETE', path, decode),
  get: <T>(path: string, decode: (raw: unknown, path: string) => T) => send('GET', path, decode),
  post: <T>(path: string, body: unknown, decode: (raw: unknown, path: string) => T) =>
    send('POST', path, decode, body),
};
