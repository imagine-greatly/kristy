# Piece 2: API client and Counter (free, read-only, guest)

## Alignment (approved by Devon 2026-12-17)
The Counter tab in `kristy/app/` works as the Swift Counter does, against the live server, signed out.
Sign-in is a later piece. Server is unchanged.

## Owns
`kristy/app/**` except `app/src/theme/**` (add to it only if a Swift token or type role is missing).

## Read (under `C:\Users\devon\Projects\kristy approved\`)
- `kristy-ios\Kristy\Surfaces\Counter\*.swift`, the Counter/networking models and client in `kristy-ios\Kristy\{Core,Networking}`
- `kristy-ios\docs\ios-specs\counter.md`, `kristy-ios\docs\api-shapes.generated.md`
- `kristy\server\routes\counter.js`, `kristy\server\lib\counterCards.js` (the code is the contract)
- screenshots `kristy\docs\rn-migration\screens\CounterUITests__*.png` (layout and type only; teaser bars are retired)

## Build
- Typed API client (`EXPO_PUBLIC_API_URL`), bearer-token hook left open for auth, error and offline states as Swift.
- Counter index (ask box, suggestion chips, Start here, sections), section list, card summary, full read, ask answer and honest miss.
- Optional `vetted_brands: {name, why}[]` rendered above "What to look for"; never render `source` or `owner`; absent or empty renders nothing.
- "Add to cart" only if it can work in this piece; otherwise leave it out and say so.

## Rules (`kristy/CLAUDE.md`, newest lock wins)
Counter is free: no meter, no teaser, no upgrade ask. No price, no first person, tier is a sentence not a chip,
copy comes from the server or Swift source, never invented. Never author health claims.

## Verify (report each)
- `npx tsc --noEmit`, `npx expo export --platform ios` and `--platform web`, `node scripts/check-theme.ts`.
- A check against the live GET routes (read-only; never call `/counter/ask` more than twice: it may spend model budget).
- A fixture test that `vetted_brands` renders name and why only.
- If the live server blocks the web origin (CORS), say so; do not change the server. Save web screenshots if possible.
Commit on `rn-migration`; no push. Report ≤30 lines: READY or NOT READY.
