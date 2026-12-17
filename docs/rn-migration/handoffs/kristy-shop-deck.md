# Kristy shop deck handoff (2026-11-04, rewritten after ship)

Goal: ship the paged shop-deck (prototype v29 + Chicken-depth cards) to iOS. DONE and uploaded.

## State
- Server: S0-S3 + fix on `main` (f813699), pushed. Live GET /api/counter/deck returns 7 decks (read back). Corpus NOT migrated (none needed). Critic SHIP.
- kristy-ios: I1-I6 + rest-lead test fix, pushed, origin/main = 14ec34e (read back via ls-remote). Critic SHIP on I2+I3 and on I4+I5 (round 1, 0 major, 5 minor).
- TestFlight: `Tools/testflight.sh` rerun after Devon accepted the Apple PLA; log shows ARCHIVE SUCCEEDED, "Uploaded Kristy", EXPORT SUCCEEDED. Apple was still processing; NOT confirmed in App Store Connect, build number not read.
- Tests: ShopDeck* unit classes 36/36. Targeted UI runs only; full UI suite never run (attach bucket). testRuleCardLeadsAnEssentialSection skips by design (every section in the `ready` fixture has an aisle briefing).
- run_all.sh 25/29. Failures: contrast.sh (paper.md lacks cartEggsDairy/cartProduce), counter_rules.sh (pickLine ScanSheet.swift:104) and rule_compact.sh (C2 checks/beyond font) both fail at 79d722a too, so pre-existing; storekit_local.sh flags stale .dd/ DerivedData from Oct 12.

## Open for Devon
- Produce aisle has no "Watch for" block (waxed/coated shown as X has no source in the trace); needs a decision.
- Thin pages: Meat & eggs no "Even better"; Chicken and Frozen fruit/veg no "Can't find".
- While the deck loads the old list shows, then flips to the deck; brief §12 wants deck chrome + ProgressView.
- Unconfirmed: pager keeps its page when an item add creates an earlier section (testAddingAnItemKeepsTheShopperWhereTheyAre passes in UI run, so likely fine).
- Another test near ShopModeShots.swift:144 uses the same stop-on-first-failed-swipe rewind as the one fixed; left alone.
- Orphan Weber Bullet source in chicken deck `sources`; 15 For-Devon trace items in docs/research/shop-deck-trace.md.
- Optional A1 gpt-image art needs spend OK.
- Instinct candidates ecbe7f8d, b1d2c59d were not adopted (adopt script hit EPERM on its lock); judged too vague.

## Next
Confirm the build shows in TestFlight, then Devon's decisions above.
