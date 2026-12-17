TIER: T3

# Piece 3: Supabase auth (Sign in with Apple, email code, Google) and account

## Alignment (approved by Devon 2026-12-17)
Signing in, staying signed in, signing out and deleting the account work in `app/` as in the Swift app.
Signed-out use keeps working unchanged. Server is unchanged.

## Owns
`app/src/**`, `app/scripts/**` (new auth test), `app/app.json` only for config an auth module needs.
No git writes, no installs (modules are already installed), no eas commands. Do not edit `server/`.

## Read
- Swift spec (sibling repo `..\kristy-ios`): `Kristy/Core/SupabaseAuth.swift`, `Kristy/Surfaces/Auth/*.swift`,
  `Kristy/Surfaces/Settings/*.swift`, `docs/ios-specs/auth.md` §3, §6 and the email-code section. Newer text wins.
- `server/routes/account.js`, `server/routes/subscription.js`; `app/src/api/client.ts` (`setTokenProvider`).

## Build
- supabase-js client with session persisted in expo-secure-store (handle values over 2048 bytes), auto refresh on foreground.
- Apple: expo-apple-authentication, scopes EMAIL only, never full name, hashed nonce to Apple and raw nonce to
  `signInWithIdToken`. Email one-time code as second rail. Google as Swift does it, using the client id in
  `kristy-ios/Config/Base.xcconfig`. No phone sign-in.
- Wire the bearer token into the API client. Settings screen as Swift: sign out, delete account (confirmed,
  same endpoint as Swift), legal links, restore-purchases left for the membership piece.
- Never start a trial speculatively; call `POST /api/subscription/trial` only where Swift does.
- Sign-out and account deletion clear the stored session and any per-user cache.
- Web must still export (guard native modules). Zero first person in copy; copy comes from Swift.

## Verify
`npx tsc --noEmit`; `npx expo export --platform ios` and `--platform web`; one node test for the storage
chunking and the nonce hashing. Never sign in against the live project. Report ≤20 lines: READY or NOT READY,
and state plainly that Apple sign-in is unproven until run on a real device.
