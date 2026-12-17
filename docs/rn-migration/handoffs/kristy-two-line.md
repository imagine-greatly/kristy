# Kristy two-line card rollout — SHIPPED 2026-10-18

## State
- Two-line rule (docs/CARD-STYLE-SAMPLES.md) on all 181 cards. kristy main 297895d+ on origin/held (main unpushed by design).
- Critic: r1 FIX (B1 live cart_pick bypassed, fixed), r2 SHIP. Suite 2663/0, twoLineCheck 0, listMatchProbe 0 wrong.
- MIGRATED 2026-10-18: counter_cards 182 rows (181 curated updated); egg + milk rows read back with new decision/tip 0.
- kristy-ios 826b30a build 8 uploaded to TestFlight (ASC processing), remote readback CURRENT_PROJECT_VERSION = 8.

## Ship notes (for Devon)
- beef_cuts_basics cart pick "100% grass-fed or grass-finished whole chuck" lands uncarded on a list: lintSections L5b
  forces the G1 term into the pick and that term outscores the chuck card (scorePool top-2). Pinned null in
  twoLinePin.test.js; fix = specific alias/perimeterId or reworded pick, then flip the expectation.
- Three sample cards' cart picks changed for lintSections (decisions/tips verbatim); milk gained its pick as an alias.
- Claim-lock gaps writers left: lamb_goat + chicken no feed facts; peppers/green beans/citrus no organic residue
  fact; oat/almond milk no seed-oil reason; canned soup no dent reason; egg "most hens" rests on one formulator source.

## Next
Nothing in flight.
