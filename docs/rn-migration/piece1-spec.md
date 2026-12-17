# Piece 1: app shell, theme, fonts, tabs

## Alignment (approved by Devon 2026-12-17: "Get this all dialed and go")
The Expo app in `kristy/app/` looks like the shipped Swift app: Oat paper, Fraunces serif, Inter body, four tabs
(Home, Scan, Counter, Haul), light only, portrait only. Swift is the spec. Server is unchanged.

## Owns
`kristy/app/**` only. Nothing else in any repo is edited.

## Read (all under `C:\Users\devon\Projects\kristy approved\`)
- `kristy-ios\Brand\tokens.json` (colour truth; drop every `dark_*`)
- `kristy-ios\Kristy\DesignSystem\{Typography,FontRegistrar,Controls,Radius,Palette}.swift`
- `kristy-ios\Kristy\Surfaces\SurfaceScaffold.swift` and the tab shell that uses it
- `kristy-ios\Kristy\Resources\Fonts\{Fraunces-VF,Inter-VF}.ttf`, `Assets.xcassets`
- `kristy-ios\Config\{Base.xcconfig,Info.plist,Kristy.entitlements}`
- `kristy\docs\rn-migration\screens\` (layout and type only; some copy and prices are stale)

## Build
1. `npx create-expo-app` (TypeScript), expo-router, routes in `app/src/app/`.
2. Identity: name "Kristy Approved", slug `kristy-approved`, owner `imagine-greatly`,
   bundle `com.kristyapproved.Kristy`, Apple team `GQ6ND3DLFU`, iOS buildNumber `15`, version `1.0.0`,
   portrait, `userInterfaceStyle: light`, iPhone only. `ITSAppUsesNonExemptEncryption: false`.
   Camera, microphone and speech usage strings copied verbatim from Base.xcconfig.
3. `src/theme/`: tokens, spacing/radius, button rule (one primary; forest fill small, forest hairline large,
   plain hairline secondary, text+chevron tertiary). Gold never on buttons or body text.
4. Fonts: cut static instances from the two variable fonts with fontTools (`pip install fonttools`), one per
   Swift type role (weight, opsz, SOFT, WONK as Typography/FontRegistrar pin them). Every cut gets a unique
   family and PostScript name (name IDs 1,2,4,6,16,17) or iOS registers only one. Keep the cut script in
   `app/scripts/`, the OFL licences beside the files, embed with the expo-font config plugin.
   Dynamic Type: `maxFontSizeMultiplier = cap / size` per role.
5. Four tabs with the Swift tab icons: asset catalog images where they exist, SF Symbols via expo-symbols
   otherwise. No hand-drawn SVG. App icon from AppIcon.appiconset. Seal/logo from the asset catalog.
   Each tab is an empty scaffold with its eyebrow/title styles; Counter content is piece 2.
6. Config: `EXPO_PUBLIC_API_URL`, `_SUPABASE_URL`, `_SUPABASE_ANON_KEY`, `_REVENUECAT_IOS_KEY` from
   Base.xcconfig (all public client values) in `app/.env` (committed). No server secret anywhere in `app/`.
7. Install with `npx expo install` every native module the whole app needs, so later pieces reuse one dev
   build: expo-dev-client, expo-camera, expo-apple-authentication, react-native-purchases, expo-keep-awake,
   expo-secure-store, expo-image-picker, a maintained text-recognition module (for label OCR),
   @supabase/supabase-js. `eas.json`: `development` (device, not simulator), `preview`, `production`.
   Do NOT run any `eas` command.

## Rules
Zero first person in copy. No price anywhere. No dark mode.

## Verify (report each result)
- `npx tsc --noEmit` clean in `app/`.
- `npx expo-doctor` passes, or each remaining warning is explained.
- `npx expo export --platform ios` bundles; `npx expo export --platform web` bundles (web is only for screenshots;
  guard native modules so web renders).
- A small check script asserting every theme colour equals tokens.json and every font file's PostScript name is unique.
Commit on branch `rn-migration` in `kristy/`. Do not push `main`. Report ≤30 lines: READY or NOT READY.
