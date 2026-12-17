# Kristy: move from Swift to React Native

Decision (Devon, 2026-12-17): the iOS app is rebuilt in React Native. The Swift app is the spec, not the base.
Everything needed is in GitHub; nothing depends on the Scaleway Mac.

## Where everything lives
| What | Where |
| --- | --- |
| Server (Express, KB, scoring, Supabase, Stripe, RevenueCat) | `server/` in this repo. Unchanged by the rewrite; the RN app is a client of it. |
| Swift app (the spec) | github.com/imagine-greatly/kristy-ios, branch `main` (all other branches pushed too; `backup/polish-local` is local `polish`) |
| Swift behaviour specs | kristy-ios `docs/ios-specs/*.md`, `docs/SWIFT-SPEC.md`, `docs/api-shapes.generated.md`, `docs/API-FINDINGS.md` |
| Brand tokens | kristy-ios `Brand/tokens.json` (paper stance, locked, see `CLAUDE.md` Non-negotiable 1) |
| Earlier Expo app | `mobile/` here (Expo 52, expo-router, supabase-js). Frozen at the old brand and $5.99; a starting point for plumbing only. |
| Screenshots of the live Swift app | `docs/rn-migration/screens/` (visual target) |
| Session handoffs and decisions | `docs/rn-migration/handoffs/`, `docs/DECISIONS.md` |
| Unpushed work, preserved | branches `held` (= main as of 2026-12-17), `corpus`, `archive/stash-0..5` |

## Branch note
`main` is production (Vercel + Railway auto-deploy). `held` is main plus 19 unmigrated, unpushed commits (vetted brands, S7).
Nothing was pushed to `main` or migrated. Migrate (`server/scripts/migrateCounterCards.js`) and push `main` only on a go.

## Swift surfaces to rebuild (kristy-ios `Kristy/Surfaces`)
Home, Shop, Counter, Scan, Membership, Auth, plus Core (43 files: models, stores, trips, entitlement), Networking, DesignSystem.

## What must carry over (locked rules, read `CLAUDE.md` first)
Claim lock, no-treatment rule, zero first person, no price, no brand negatives, paper brand, stamp earned, never reshape verdictEngine output.
Money: $6.99/mo, $44.99/yr, RevenueCat, Sign in with Apple, shop mode members-only.

## Not in git (by design)
Secrets: `server/.env` (Supabase, Anthropic, Stripe, USDA keys), RevenueCat and App Store Connect keys. Re-issue from each dashboard.
iOS builds still need Xcode on a Mac; with RN use EAS Build (`mobile/eas.json` exists) so no owned Mac is needed.

## First steps for the RN session
1. `npx create-expo-app` fresh (or reuse `mobile/`), expo-router, TypeScript.
2. Port `Brand/tokens.json` and fonts (Fraunces) into a theme.
3. API client against `docs/api-shapes.generated.md`; auth via Supabase + SIWA.
4. Rebuild surfaces in order: Counter (free, read-only) → Scan → Home/lists → Shop → Membership.
