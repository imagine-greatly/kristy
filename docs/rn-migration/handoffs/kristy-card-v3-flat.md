# Kristy large item card: v3 flat (2026-11-07)

State: kristy-ios local commit 2a331b3 (on b6e66ca), NOT pushed, no TestFlight. kristy main 85b71eb clean, corpus migrated (203 rows). No KB edits pending.

Approved design (Devon): artifact https://claude.ai/artifact/3YrDGCBxSzwHBHS28mgcEP column "v3 flat"; source /private/tmp/claude-501/-Users-m1/kristy/a86bcff2-79bc-41c9-850e-9973dc6d885f/scratchpad/card-variants.html. Title only (no sub header), one "What to look for" list (first row tagged Grab this), flat, Avoid = black bold text + red X, no card fills.

Problem: live render (scratchpad/kb-chicken-large.png) shows raw KB copy: "Read ..."/"Packs can carry..." verbs, USDA Organic twice (buying_tips vs pick_steps differ slightly), Non-GMO row repeating its own why, wrong why on "Can't find it?", "EVERYTHING ELSE" kicker above title (cause unchecked), unmatched labels dropped.

Next (Devon: move on recs):
1. Chicken KB copy via server/scripts/lookfor/apply.mjs (verbatim quote per line): 5 Look for lines, no dups, no Non-GMO line; noun-phrase bold, why only from labels_decoded.
2. Check the kicker and the dedupe (near-dup lines) in ShopDeckPageView.
3. Show Devon chicken, then same pass for all cards; critic; push 2a331b3 + migrate together. Report code pushed / corpus migrated separately.
Open: onions/garlic source; wire lintLookforScope into lintCard?; tier_note vs look_for[0] overlap lint.

## SHIPPED 2026-11-07
- kristy main 19380d7 pushed; kristy-ios main 16cac7b pushed (both confirmed via ls-remote).
- Corpus migrated live (202 curated upserted, table 203 rows). TestFlight: archive, export, upload succeeded (tf.log, exit 0); processing at App Store Connect.
- Not done / open: ~190 cards still have imperative-led Look-for lines (server/scripts/lookfor/v3sweep.mjs lists them); chicken do line (lib/doLines.json:26) still says "Look for"; TIER_NOTE_RESTATES_LOOK_FOR not wired into lintCard; 265 label terms (143 cards) no longer shown on item page; Avoid X is orange (no red in palette); no one has seen a render of the new item page.
