# Kristy plan 2026-09-24 (planner@opus) — Plan I APPROVED by Devon 2026-09-24 (wordmark: delete). Plan II awaits S2.

Scout first. Every forge dispatch has {S#} slots; fill them from scout's verbatim path:line answers.

## Plan I: fixes + landing variants (all T1 forge@sonnet, no critic). RECOMMENDED FIRST.
S1 scout Qs: (1) kristy-logo.png path, size, alpha, already on a forest square?; Plate colorset == #14472F? (2) AppIcon_1024.png + Contents.json path; does any Tools/checks script read the icon? (3) Scan-entry "Kristy" wordmark file:line + Palette accessor (4) every hit for "Those save to an account." (5) where midtrip/finished render the Home headline, why ready skips it; web `ready` hero copy verbatim (6) Counter first-card view + top inset; counter.md top order (7) landing disc view file:line; debug-arg reads RootView.swift:32 / KristyApp.swift:131 verbatim (8) Swift twin of dash.mjs, or none.
- P1 Assets: KristyLogo imageset, Orange colorset (#7E2E0D) + Palette.orange. Verify palette_mirror.sh, palette_names.sh, identical_arms.sh exit 0.
- P2 App icon: logo on #14472F 1024 square, no alpha (sips, or Tools/icon/compose.swift). Verify sips 1024/1024/no alpha. [parallel-safe with P3]
- P3 Delete the Scan-entry brass wordmark (alternative: recolour to ink) + delete the completed-Haul "save to an account" line. Screenshots + grep 0. [parallel-safe with P2]
- P4 Counter first card respects the top safe area; section browse moves only if counter.md says so. Verify with snapshot_ui minY.
- P5 Ready Home gets the midtrip/finished headline as first child, web ready copy verbatim (absent → copy agent); "Start shopping" stays the one filled action.
- P6 DEBUG `-kristy.debug.landing blank|square|round|none` → 4 real screenshots (home + trip empty). V1 square (logo on forest plate, 56pt, paper ring) recommended. After Devon picks: T1 deletes the arg + losers; T0 edits surfaces.md §1.4a row 2 + §1.4c.

## Plan II: scan card (after S2 scout)
S2 Qs: current scan view + presenter; decoder fields (stamp, tier, universalLayer, affirmationLayer, note, unverifiedRead, ingredients, OFF image); do reason+sources reach a GUEST?; verdictEngine tier constant; existing entry sheet + photo-crop holder; Tools/*/run.sh driver to mirror + GTINs for approved+stamp / with note / swap / partial / non-food / miss; can the card be reached without a tap?
- B1 [T2 forge@opus + critic@sonnet] ScanCardModel.swift pure mapping (showLogo = stamp only) + Tools/scancard/run.sh fixtures; plant/revert proof.
- B2 [T2 forge@opus + critic@sonnet] ScanCard.swift view per spec (Fraunces word = largest type, 28pt logo corner, no tier words, one filled button). 6 state screenshots, contrast.sh.
- B3 [T1] wire at the call site, row tap → sheet, delete the old view; add-to-cart increments the count.
Risk: if a guest gets no reason/sources, the row sheet becomes an API-FINDINGS entry. ~16 launches against the 20/hr attach bucket; one simulator at a time.

SIWA: not in the plan. Cable session on a real device via kristy-ios/docs/ios-specs/siwa-config-runbook.md.
