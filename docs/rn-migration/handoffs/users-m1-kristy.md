# Kristy handoff (2026-12-08)

## Task
"Kristy approved" brand rows (vetted_brands) on 9 counter cards: beef, chicken, eggs, pork, milk, yogurt, butter, cheese, canned fish. Lamb, fresh fish, produce, bread, snacks and pantry are look-for cards with no brands.

## Locks
- 2026-12-08 (Devon): the brand bar is PRODUCT QUALITY only: pasture, clean feed, small flocks, 100% grass-fed and grass-finished, regenerative, no hormones or pesticides. Owner never disqualifies (PE or big-company owned is fine; Pasturebird stays). Vital Farms is OUT (feed). A card shows brands at 3 or more; keep researching to 5.
- 2026-12-05: Whole Foods or Sprouts shelf required (Costco as an extra chip). Text rows: name, one-line why, store chips.

## State
- kristy main tip 016de76 = origin/held. origin/main 835d5ba (behind). NOT migrated. iOS I2 rows are pushed to kristy-ios.
- Current rows: beef 5, chicken 5, eggs 5, pork 4, milk 4, yogurt 5, butter 4, cheese 5, canned fish 5 (42 total).
- Research: docs/sources/brands/elevation-pass.md (236541b). Its owner-based FAILs are void under the 12-08 lock; its quality facts and new candidates stand.

## Exact next step
1. DONE 2026-12-09: quality pass (docs/sources/brands/quality-pass.md), S7 rows e789f4e (critic SHIP, pushed held, not migrated, main unpushed), review page https://claude.ai/artifact/SxMf5usJVUpCmWjDiTCcET. Counts: beef5 chicken5 yogurt5 fish5 butter4 milk4 eggs3 pork3 cheese3.
2. Next: Devon's go -> migrate (node server/scripts/migrateCounterCards.js from server/) + push main. Optionally first: research shelf-verify gaps (Utopihen, Kreider, Joyce Farms pork, Mill-King, Organic Valley pasture eggs, cheese candidates) to lift short cards toward 5; Kalona butter source is Amazon snippet, re-fetch a brand page.
3. Defaults applied awaiting Devon: butter/cheese say pasture-grazed/pasture-raised not grass-fed; Maple Hill, duBreton dropped; Mary's and Painterland held; Eel River dropped (replaced by Simpson's, no quality verdict) and Kerrygold removed (report HOLD).
Open: counterCardLint.js CONGLOMERATE_OWNED (Tyson/JBS/Cargill) still encodes old owner rule; propose loosening or keep.
