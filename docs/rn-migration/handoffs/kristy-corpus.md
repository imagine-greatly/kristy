# Kristy corpus session — brief (written 2026-10-06)

Devon runs two sessions side by side and dictates the task in each:
- **Plan session:** `/Users/m1/kristy` + `/Users/m1/kristy-ios`. TF4 feedback plan
  (`kristy-ios/docs/plans/TESTFLIGHT-4-FEEDBACK-PLAN.md`).
- **Corpus session (this one):** `/Users/m1/kristy-corpus`, a git worktree of kristy on branch `corpus`.

## Rules for the corpus session
- Work only in `/Users/m1/kristy-corpus`. Never edit `/Users/m1/kristy` or `kristy-ios`.
- Push `corpus` to `origin/corpus` as a backup:
  `git -c credential.helper='!gh auth git-credential' push origin corpus`.
  Never push `main` from here. Merging into main/held is a separate step, done when Devon says.
- Never edit `CLAUDE.md` here. The plan session amends it (brand rule NN#1, piece P2), and two
  sessions editing it would conflict.
- `server/.env`, `server/node_modules` and `node_modules` are symlinks into `/Users/m1/kristy`.
  They are excluded from git; never commit them.
- **Migration** writes the live `counter_cards` table, which the iOS app reads. Before running
  `node scripts/migrateCounterCards.js`, confirm with Devon that no UI run or screenshot pass is
  live in the plan session.
- **Baseline at setup:** `corpus` = `dacf56f` (same as `origin/held`), with build 4 (15 cards)
  committed, NOT migrated, NOT pushed to main. `node --test` in `server/`: 810 pass, 0 fail,
  measured 2026-10-06 in this worktree.

## Progress
- **K1 DONE 2026-10-06** (Devon said go; no UI run live). Pre-diff: table 98 = 94 curated + 4
  generated; KB ahead by exactly the 15 build-4 cards. Migration: 15 inserted, 94 updated,
  0 retired rows deleted. LIVE `counter_cards` post-upsert: **113 rows — 109 curated + 4
  generated** (real select, 15/15 build-4 slugs present). KB: 131 entries = 109 cards + 22 picks
  at `dacf56f`. Plan session: carry this into CLAUDE.md "Infrastructure state" (not edited here).
- Generated live: gen_guanciale_worth_buying, gen_goat_meat_quality, gen_live_fermented_foods,
  gen_choosing_a_real_cereal. The last restates curated `breakfast_cereal` → fold candidate for K2.
- K2 plan `docs/plans/K2-COVERAGE-PLAN.md` (d917cfe) APPROVED 2026-10-06 with all recs, plus:
  whole store incl. niche (kombucha, ferments...), holistic stance first; brand/junk items
  (oreos, doritos, nutella, fairlife, energy drinks) get NO alias and NO card, carried plainly;
  readability standard + readability pass over the 109 live cards; run K steps back to back.
  Each migration still needs Devon's "no UI run live" confirm. Planner amending plan.
- Devon's goal for K2+: cover the ~95% of everyday grocery items, plus broad category cards
  ("meat" etc.). Next: planner drafts a coverage plan for approval.
- 2026-10-06 Devon: run K steps back to back, no check-ins; migration UI check is now a
  self-check (`pgrep -fl xcodebuild`; `xcrun simctl list devices booted`), hold if busy.
- **K2-0 DONE** f5e6275 (critic@sonnet SHIP): universe 123/206 covered, 0 wrong, 15 carried
  (`cd server && node scripts/listMatchProbe.js --universe ../docs/coverage/universe.json`).
  BLS strata archived docs/sources/k2/ (cu.item, aggregation, 2025 relative importance, cx.item);
  ELI content list unreachable. Strata not yet mapped to universe rows (do at K25 widen).
  Ship notes: 'soda' substring flags "baking soda" in compileGapBacklog:181; carried rows with
  expect skip the check silently (listMatchProbe ~108).
- **K3 DONE** b1d2415: VOICE_SPEC "Readable in the aisle". Pushed origin/corpus = b1d2415.
- **K4 DONE** c713493 (critic@opus SHIP r2; npm test 818/0): `readability()` in counterCardLint.js
  (headline+do >26, short_answer >40, sentence >20 words, stacked), not yet wired into lintCard (K13).
  Fires on 89/89/39 of 109 cards. Baseline snapshot fixtures/kb-pre-readability.json = 280be83.
  Pushed origin/corpus = 280be83 (ls-remote verified).
  Ship notes: abbreviation/closing-quote sentence ends can over-flag (never skip); 20 cards have no
  short_answer finding.
- **K5 DONE** d9339f1 (critic@opus SHIP r1): produce 1-17, readability 47→0, npm test 836/0, probe 0 wrong.
  passRule.js number check now searches only the rewritable fields, not source URLs. Pushed origin/corpus = d9339f1 (ls-remote).
  **NOT MIGRATED**: the self-check found xcodebuild running (kristy-privacy-check) and iPhone 17 Pro booted. Migrate at the next clear check.
  Ship notes: strawberries short_answer no longer says the test was commissioned or that it was Driscoll's (the hedge "One box, tested once." stays);
  the Driscoll's lawsuit sentences in detail predate this pass (an open NN9 question); sprouts_raw.card_why keeps an em-dash
  (card_why sits outside readability()); passRule checks numbers but not named concerns, which critics check by reading.
- Remaining slices by category, with findings counts: dairy 12, poultry 7 + eggs 6, beef 6 + pork 1 + meat_counter 2 + deli 3,
  bulk_pantry 22, label_terms 19.
- **K6 DONE** aa4418b (pushed, ls-remote verified): produce 18-22 + seafood, 41→0, npm test 850/0, probe 0 wrong.
  critic@opus r1 BLOCK (R5: pounds-force in stone fruit short_answer). The admin applied the critic's exact fix and restored the
  "U.S. farmed" qualifier on hybrid striped bass. **NOT MIGRATED**: simulator still booted.
  Ship notes: mercury detail says "usually skipjack"; canned_fish watch_out keeps "purse seines" (old text).
- **K7 DONE** 5505c10 (pushed, ls-remote verified): dairy 12, 39→0, npm test 862/0, probe 0 wrong. critic@opus r1 BLOCK
  (R5: "fatty-acid profile" in grassfed_butter short_answer). Fixed: the short_answer says "The fat itself shifts modestly too."
  and the original sentence moved verbatim to detail; the critic's raw_aged_cheese detail reorder was also applied. **NOT MIGRATED**: iPhone 17 Pro still booted
  (no xcodebuild; only the XcodeBuildMCP servers). The self-check needs dangerouslyDisableSandbox, since the sandbox blocks pgrep and simctl.
  Ship notes: yogurt_live_cultures detail repeats the kefir sentence; oat_milk short_answer ("The archived paper studied...")
  reads like a source note (old text, unchanged).
- **K8 DONE** 7a2fc3a (pushed, ls-remote verified): poultry 4 + eggs 6, 41→0, npm test 872/0, probe 0 wrong. egg_storage do
  line em-dash removed, doLines.json rebuilt. critic@opus r1 BLOCK: R5 also covers headline, why and buying_tips (cuticle, Julian), and a lost
  full stop in no_antibiotics_poultry detail; the admin applied the fixes. **NOT MIGRATED**: sim still booted.
  Ship notes: "Phosphate" in the rotisserie headline, "collagen" in the chicken_cuts headline and "GMOs" in egg_labels tips are possible R5
  cases (printed label words); verbatim moves into detail leave some repetition (chicken_cuts, egg_shell_color, egg_storage);
  em-dashes remain in frozen labels_decoded and the egg_shell_color title.
- **K9 DONE** a6378db (pushed, ls-remote verified): meat 11 (beef 6, pork 1, meat_counter 2, deli 2), → 0, npm test 883/0,
  probe 0 wrong. critic@opus SHIP r1. Optional "animal’s age" fix reverted (42 words). **NOT MIGRATED**: sim still booted.
  Ship notes: beef_cuts_basics title and ground_beef_lean_ratio labels_decoded keep em-dashes (frozen); dry_brine short_answer
  "dry surfaces brown" reads as sufficient (original "precondition" wording is in detail); "coming down in price" moved to detail.
- **K10 DONE** c8cac7e (pushed, ls-remote verified): bulk_pantry 15, 45→0, npm test 898/0, probe 0 wrong. critic@opus r1 BLOCK
  (olive oil "passes" → "has to pass"; PPO → "a chemical treatment", PPO named in detail); admin applied. **NOT MIGRATED**: sim booted.
  Ship notes: old em-dash asides remain in detail of oats, honey, whole_spices; whole_spices why still says "volatile oil".
- **K11 DONE** c150947 (pushed, ls-remote verified): label_terms 19, 78→0, npm test 917/0, probe 0 wrong. critic@opus r1 BLOCK
  (lost full stop in label_pasture_raised_feed kristy_take); admin applied. **Readability pass complete: readability() 0 findings
  on all 109 KB entries.** NOT MIGRATED (K5–K11): sim booted.
  Ship notes: label_serving_size hedge "not what is good for anyone" now only in detail; em-dashes remain in frozen labels_decoded/titles/sources.
- **K13 DONE** da6f2a5 (pushed, ls-remote + diff verified): readability() fail-level in lintCard; look_for "<term> — <meaning>"
  single leading separator exempt (second dash still fires); why rewritten in raw_milk, raw_aged_cheese, sprouts_raw. critic@opus SHIP r1.
  npm test 918/0, probe 0 wrong. NOT MIGRATED (17:28 check: no xcodebuild, iPhone 17 Pro still booted).
  Ship notes: look_for strip also lets a generated "X — aside" pass pre-persist; lost "while"/"because" connectives (raw_aged_cheese,
  sprouts_raw); raw_milk "A good one" wording for Devon to read.
- **K14a DONE** 3f34250 (pushed): docs/sources/k14/ 27 files, 8 subjects. Spec .pipeline/specs/K14.md committed 5d08157 (pushed, ls-remote).
- **K14b in flight**: split in 2 sequential forge@opus pieces (same KB file). Piece 1 = 3 new cards + do-lines rows + doLines.json.
  Piece 2 = 4 picks, produce_seasonality squash alias move, ripeness cantaloupe/pineapple aliases+asked_as, fixture mirror,
  server/test/acceptance/k14.test.js (C1–C12). Then critic@opus on the whole K14b diff, commit, push. Not migrated.
  Piece 1 DONE wip cf02724 (pushed): 3 cards, do lines, card pin 109→112 (admin T0). npm test 918/0, probe 0 wrong.
  Critic to check: "baby bella" in cremini labels_decoded (NN9?); ATK commercial page cited for duck yolk 42% vs 32%.
  Mushroom asked_as score 3 (= weak ceiling), top but not confident.
  Piece 2 DONE wip a069507 (pushed): picks, alias moves, fixture, k14.test.js. Admin T0: pick pin 22→26; compound rows
  'Butternut or acorn squash'/'ginger and turmeric root' dropped from C1 (matcher + 3-word pick cap; never matched before).
  npm test 999/0, k14 81/0, probe 0 wrong.
- **K14b DONE** b8685ad (pushed; ls-remote = HEAD, remote KB diff empty). critic@opus SHIP r1, 0 blockers. Admin applied notes:
  ginger pick "Pick firm roots, ginger smooth and uncracked, and keep both sealed in the fridge." + UF/IFAS turmeric source
  (pick lines cap 16 words); egg whites "destroy Salmonella" (21 CFR 160.140). npm test 999/0, k14 81/0, probe 0 wrong.
  KB now 112 cards + 26 picks. **NOT MIGRATED** (K5–K14): 2026-10-06 check found plan session's xcodebuild test
  (kristy-uisuite) running + iPhone 17 Pro booted.
  Ship notes: mushroom asked_as top at score 3 (= WEAK_MATCH_CEILING, not confident); duck yolk 42%/32% cites America's Test
  Kitchen (only archived source); "baby bella" kept (UMass lists it as a common name, not a brand); spec gap: specs adding
  cards/picks must own counterCardLint.test.js + kindFilter.test.js count pins; spec C1 asserted 2 compound rows unreachable
  under the 3-word pick cap (the before-state of those rows was reasoned, not measured).
- **K15 DONE** e0276fb (pushed; ls-remote = HEAD, remote diff empty). Sources e35a194, spec 19bfbef, wip fe3cddf/80b8d09.
  Cards ham, turkey_bacon, cured_pork, lamb_goat, organ_meats, bison, venison_game, duck_meat, meat_case; picks pick_jerky,
  pick_soup_bones; pick_lamb deleted (aliases → lamb_goat); gen_goat_meat_quality + gen_guanciale_worth_buying on
  RETIRED_GENERATED. KB 121 cards + 27 picks. critic@opus SHIP r1, 0 blockers. npm test 1134/0, k15 135/0, probe 0 wrong.
  Admin rulings (in spec): counterAsk gap goat→rabbit; listMatch 'Beef or chicken liver'→organ_meats; turkey_bacon +3 aliases.
  **NOT MIGRATED** (K5–K15): 20:28 check found iPhone 17 Pro booted + plan session B6-fix running.
  Ship notes: Open-for-Devon 1–6 took spec defaults; ham/cured_pork carry 4 question aliases beyond the spec table (admin
  asked forge to lift WEAK asks, all now 6); soup-bones decision reworded to "Ask the meat counter which soup bones it
  carries." (source named farmers only); fold aliases pork jowl/pork cheek/chevon/cabrito re-homed, "goat curry" dropped
  (cooking); venison is hunted-game only, no farmed line (extension files cover hunted only); bison has one watch_out;
  duck's 2nd source is a 9 CFR excerpt and meat_case sources are general; no archived source names guanciale (FSIS "Pork
  Jowl" carries it); ham cooking temps omitted (MSU 160°F vs FSIS 145°F conflict); MSU/PSU source re-checks were by eye;
  CLAUDE.md says 3 generated rows but live had 4 (now 2 after this fold migrates). Try-this-week candidates: lamb_goat
  (covers the "lamb" promote ask), organ_meats (covers "chicken livers"); judge cart_pick before adding.
- **K16a DONE** 606c9c9: 37 seafood source files in docs/sources/k16/ (none retyped). Gaps: anchovies no gov/extension
  source; fish sticks only 21 CFR 102.45; NOAA species pages mostly biology; several commercial sites (tastingtable,
  chowhound, sporked, saveur, masterclass) used.
- **K16 DONE** b01ea2f (feat; sources 606c9c9, spec 96704ba, wips 34c76ea/13bb53c). 7 cards (121→128) + 2 picks (27→29). critic@opus SHIP r1. npm 1269/0, k16 135/0, probe 0. **Ship notes for Devon:** (1) frozen fish fillets → white_fish, not fresh_vs_previously_frozen_fish (K6 alias lock); (2) bare seafood → seafood_counter, same as K15 meat → meat_case (matcher partial-alias behaviour, unpinned in K15); (3) seafood_counter smell line and white_fish colour line repeat fish_freshness_at_counter checks (sourced, no contradiction); (4) crab detail "use within 1 to 2 days" is UMaine general seafood storage, not live crab; (5) smoked_salmon cites UMaine 3110 but no sentence rests on it; (6) smoked_salmon draft claims dropped as unsourced (firm and glossy, fridge days, salt crystals); (7) universe.json lobster/anchovies rows still carry the old mechanism. Try-this-week candidates: scallops, clams_mussels_oysters. Not migrated: K5–K16 held (iPhone 17 Pro still booted 21:0x).
- **K17 DONE** 0bd98b1 [T0 admin]: thinNotes now name measured gaps only. Meat: rabbit, veal. Seafood: octopus, squid, crawfish. npm 1269/0. Next K18 bread & grains: K18a sources (researcher) → planner spec → forge pieces → critic.
- **K18a DONE** 852c6a0. **K18b spec DONE** 33d69a0 (pushed, ls-remote, diff 0): .pipeline/specs/K18.md, 8 cards 128→136 (sprouted_grain_bread, sprouted_grains, specialty_flours, gluten_free_bread, buns_rolls, pastries_muffins, muesli, bread_aisle) + picks pick_english_muffins, pick_pita_naan 29→31. Granola stays on K9 breakfast_cereal (frozen). Cereal fold armed only if 0c shows breakfast_cereal already wins gen_choosing_a_real_cereal question. Open-for-Devon 1–12 defaults taken. Turn budgets are [PLACEHOLDER] in Dispatch. **NEXT SESSION: run pre-check 0 (0a–0e incl. KEEPS priors for sourdough/bagels/tortillas/pretzel bread/oats, real 0b fold question, anchor re-read) → amendments → forge piece 1.** Session stopped here at Devon request. Migration K5–K16 HELD (sim booted).
  Try-this-week pool request still open (32+ cards).
- **K18 pre-check 0 DONE** 66c6487 (pushed, ls-remote): fold ARMED (`what cereal` → breakfast_cereal, aliasScore 2; FOLD_ASKS from query_seed); oats id = oats_steelcut_rolled_instant; flour priors ruling accepted; anchors 6/6; baseline 1269/0. **Piece 1 DONE** wip f5c9ae5 (pushed, ls-remote): 1358/34 (pin + 33 piece-2), probe 0 wrong; rulings: 2 titles singularised, buns_rolls asked_as swapped for scope gate. **Piece 2 DONE** wip 2c8482b (pushed): 1392/0 (admin-run), probe 0 wrong; 2 pastries asked_as swapped (scope gate), muesli tier_note reworded. **K18 DONE** feat 336c307 (pushed, ls-remote): critic@opus r1 BLOCK 1 blocker (Danish-only fat claim generalised) applied verbatim; 1392/0, probe 0 wrong. Ship notes: pastries decision/cart_pick also served to muffin asks; croissant aliases rest on Danish source (Costco croissant archived, uncited); sprouted_grains detail omits AACCI "nutrient values not diminished". Corpus 136 cards + 31 picks.
- K20 fermented: SHIPPED 1b013e5 (critic@opus r1 SHIP, 5 notes in K20.md; 1685/0, probe 0 wrong). Next: K21a pantry I sources (researcher@sonnet).
- K21 pantry I: K21a sources DONE 0cacb09 (55 files). K21b spec DONE 4fb6ff4; pre-check 0 + Admin amendments 94486f3 (7 KEEPS → null, seed_oil constraint on cooking_oils, Open 12 default taken). Piece 1 DONE 9e3ea4d after planner r2 a06c512 (bare salt/sugar/tea aliases dropped; Open 13 default: bare rows get no card until a listMatch qualifier guard unit). 1811/61 expected reds, probe 0 wrong. Piece 2 DONE d5a0c23 (1872/0, probe 0 wrong, tea fix (a) x2). **K21 DONE** (feat after d5a0c23): critic@opus r1 SHIP, 0 blockers (.pipeline/runs/K21.REVIEW.md). Admin-run 1872/0, probe 0 wrong. Do lines 170 (lint pin). NOT MIGRATED (K5–K21 held).
  Ship notes: (1) maple_syrup carries the table-syrup rule (21 CFR 168.180) beyond labels_decoded, sourced but drift; (2) cooking_oils "Refined oil for high heat" vs engine's seed_oil skip, Open 12 is Devon's call; (3) turbinado "minimal refining" verbatim from source; (4) bare salt/sugar/tea rows get no card (r2/Open 13, honest miss); (5) fix-(a) aliases are question strings ("is lard worth buying"). Shipped d6e34de (pushed, ls-remote = HEAD).
- K22 pantry II (sauces & cans, 13 incl. broad condiments): K22a round 1 wip f74cd6c (31 files, pushed; dupes hot_soy-1=pasta_sauce-3, condiments-2=ketchup_mustard-2). Round 2 d10c4d7 (49 files, pushed). Still thin: coconut_water, olives (no grade std), hot_soy (no brewed-vs-hydrolyzed univ page), mustard, seaweed (no ODS). K22b spec DONE a1457f8 (pushed): 13 cards, pins cards/doLines 170→183, holistic framing per Devon 2026-10-07, R3-1…R3-8 holistic source requests, olives-1 + FAO BANNED. IN FLIGHT (parallel): researcher round 3 (R3 rows → docs/sources/k22) and forge@opus pre-check 0 on a1457f8 (appends Admin amendments to K22.md, hot_soy "hydrolyzed soy protein" fix). Then: fold R3 sources into spec (planner amendment) → piece 1 (7 cards) → piece 2 (6) → critic@opus. Then planner spec → pre-check 0 → pieces → critic.
- **Devon idea 2026-10-06: discovery nudges on broad list items** ("bread" → "try sourdough…"). Proposal is in
  the session reply. The existing mechanism is SWAP_OFFERS/offerLine in server/lib/listVoice.js (generic words only, one
  offer per row, a decline is permanent, no health claims). The broad cards are not built yet (K15-K24). His example's
  "gut microbiome" line cannot ship as written: no KB source, and NN2/NN3 apply.

## Track K (from the approved plan)
- **K1:** migrate build 4. First dry-run and diff the KB against the table; expect exactly
  15 new curated cards. Then migrate and record the post-upsert count in the corpus count
  (CLAUDE.md "Infrastructure state"). Note it in the handoff, not in CLAUDE.md here.
- **K2:** pick build 5 subjects from `counter_gaps` (gapFeed), then source → cards → critic, per
  the CLAUDE.md corpus rules. Grep every cited URL verbatim against the archive.

Devon's earlier sequencing put corpus after TestFlight 5. He chose to run it in parallel on
2026-10-06. Nothing here goes live without his say.

## Request from the plan session: Try this week pool (2026-10-06, Devon approved TW plan D6)
The Try-this-week pool (kristy server/lib/tryPool.js, `GET /api/counter/try`, commit a9a2b3a) holds 20 curated
cards, so it runs dry after ~20 weekly trips. To reach 52 weeks it needs at least 32 more curated cards. Each card needs a
non-generic `cart_pick` and a label/buying-truth do line in doLines.json. Rank these by `counter_gaps` under K2;
the normal corpus rules apply (sources grepped verbatim, critic, nothing live without Devon).
- **New subjects (18):** kimchi, sauerkraut, leeks, fennel, winter squash, beets, bok choy, radishes, parsnips,
  chicken livers, anchovies, trout, clams/oysters, farro, buckwheat, millet, dates, figs.
- **Promote picks to cards (9):** kohlrabi, okra, swiss chard, mangoes, asparagus, eggplant, snap peas, tofu, lamb.
- Adding an id to `TRY_POOL` is a plan-session server edit. Report new card ids in this file; do not edit tryPool.js.

- K22 2026-10-07 18:2x: pre-check 0 DONE; admin rulings P1=A (piece 1 owns listMatch.test.js:99, one edit: ketchup→ketchup_mustard, pasta sauce→pasta_sauce), P2=A (ask 'is bicarbonate of soda worth buying'); 17c0bbf pushed. Round 3 sources 22 files 9e8026e pushed (ls-remote=HEAD); unmet: FDA fruit spread, lacto-fermented salsa, pepper-mash ext, young coconut, EU balsamic spec. R3 fold committed 0e7cb28 (pushed, 4-step verified). Piece-1 single dispatch BLOCKED (forge 6-turn budget). New shape: per-card staging to .pipeline/runs/k22/<id>.json via CARD-BRIEF.md (dispatch MUST carry "[new-file] <abs path>" line or agent-gate takes whole repo), then wiring dispatch(es) merge KB at ANCHOR :10355, do lines, listMatch.test.js:99, k22.test.js; spec pins: piece1 doLines 170→177, lint pin 183 only at piece 2; kindFilter untouched. vinegar staged READY (wip 5c41308, local). IN FLIGHT: 6 parallel stagers (pasta_sauce, jam, ketchup_mustard, mayo, hot_soy_sauce, canned_soup). Then wiring. Next: wip commit → piece 2 (6) → critic@opus. Critic notes: pasta_sauce-4, ketchup_mustard-5 low tier; vinegar-8/9 Italian paraphrases; planner retyped K22.md in one Write (decision cells checked unchanged).
- K22 DONE 2026-10-07: feat 1ff44e9 pushed; four-step verify passed (rev-parse = ls-remote = 1ff44e9, remote KB byte-identical). The earlier GitHub 500 "remote rejected" pushes cleared on retry. KB 214 entries, doLines 183, lint pin 183, npm test 2062/2062, listMatchProbe 0 wrong, dry-run 214→183 cards. dv critic (gpt-6-astra): FIX at r1 with 3 majors (hot sauce vinegar definition, "Ripe olives" decoder → "Ripe-type olives", coconut water "100 percent juice" decoder cut), then SHIP at r2 with 0/0. NOT MIGRATED (K5–K22 held). Spec gaps filled: olives "cure(s)" → "curing" (KB health regex); condiments got the alias "condiment aisle" (≥3-alias rule).
  Ship notes for Devon: vinegar Italian paraphrases and jam's sugar line are supported; pasta_sauce-4 is accepted as an attributed family recipe; ketchup_mustard-5 is attributed history; tier_note/short_answer overlap doesn't block; olive OCR paraphrases are fine ("iron salt" sidesteps ferrous/ferric); apple cider vinegar spec bookkeeping conflict (:730/:732 null vs :764 vinegar) is a minor; the "80 cards · 0 flagged" summary line in docs/do-lines-review.md is stale.
  Next: K23 (planner spec → pre-check 0 → per-card staging → wiring → dv critic).
- K23 snacks & deli (13: crackers, tortilla_chips, potato_chips, popcorn, pretzels, snack_bars, trail_mix, snacks, hummus, deli_salads, prepared_meals, fresh_pasta, deli) STARTED 2026-10-07: no K23 ids in KB yet (K7 deli coverage lives under another id; the planner checks the boundary). IN FLIGHT: researcher round 1 → docs/sources/k23 (uncommitted until it returns). Then: commit sources → planner spec K23.md → pre-check 0 → per-card staging → wiring → dv critic.
  K23a round 1 DONE: 69 sources b27ad90 pushed (ls-remote=HEAD). Not archived: pa.gov + fmi deli PDFs (no PDF extractor). Thin: extension sources; deli/prepared_meals storage & Listeria; label terms on popcorn/pretzels/fresh_pasta/tortilla_chips; trail_mix sulfites; hummus shelf life. IN FLIGHT: planner@opus writing .pipeline/specs/K23.md (K22 template, R2 requests for thin cells, K7 deli boundary).
  K23 spec 33bdcfa pushed (ls-remote=HEAD): 2 pieces (7: crackers…trail_mix | 6: snacks, hummus, deli_salads, prepared_meals, fresh_pasta, deli), pins 183→196, picks 31, 13 R2 source requests; A1 dropped pretzels "mineral flavor" (C10). Boundaries: lunch/deli meat stays deli_meat_uncured, rotisserie stays rotisserie_chicken, granola stays breakfast_cereal; "chips"/"cookies"/"protein bar" stay misses. Defaults taken on the 10 open-for-Devon items. IN FLIGHT (parallel): researcher R2 → docs/sources/k23 (new files only); forge@opus pre-check 0a–0e → K23.md Admin amendments + K23-genrows.json. Then: fold R2 into spec → per-card staging piece 1 → wiring → piece 2 → dv critic.
  K23 pre-check 0 DONE (forge@opus): READY, 2062/0 baseline, fold NOT ELIGIBLE, no fixes armed; A7 "refrigerated pasta" today → pasta_dry (build must move it); A10 title pulls chips→tortillas/organic_worth_it_by_type, bars→breakfast_cereal. Admin rulings A13 (piece 2 re-pins k14:53 egg salad → deli_salads), A14 (no edit). 4847136 pushed; it also swept in 5 in-flight R2 source files (crackers-8, fresh_pasta-6, trail_mix-7/8 + 1), same race as K22. IN FLIGHT: researcher R2. Next: R2 commit → fold R2 into spec → piece-1 per-card staging.
- K23 R2 committed 6081f5c (pushed, ls-remote match). R2 actual: 4 MET (R2-1, 3, 8, 11; commit msg says 5, wrong), 7 PARTIAL, 2 UNMET (R2-5 hummus, R2-13 dry-roasted). hummus-6 (irrelevant canning page) deleted before commit. Planner folding R2 as A18 into K23.md (in flight). Next: piece-1 staging.
- K23 A18 (R2 fold) committed 63c36b1, pushed, remote spec cmp-identical. Piece-1 staging dispatched (forge@opus, 7 files .pipeline/runs/k23/). Next: wip commit, piece-1 wiring.
- K23 piece-1 staged, committed fbf7357 (pushed, ls-remote match); admin re-ran lintCard [] x7, 30/30 URLs archived. Piece-1 wiring dispatched (forge@opus): KB +7, do-lines +7 (→190), counterProbe48 crackers flip, k23.test.js. Ship notes: crackers detail follows source (animal crackers, not graham); snack_bars granola-name line cut (source truncated).
- K23 piece-1 wired, committed 3cd665a (pushed, ls-remote match). Admin re-ran: npm test 2176/2229, 53 fail all expected (lint pin 190≠183 + piece-2 ids absent); listMatchProbe 0 wrong. Ship notes: C2 thin wins at score 3 (crackers/popcorn/pretzels asks, no 2nd); do-lines-review "80 cards" footer stale. Piece-2 staging dispatched (forge@opus, 6 files).
- 2026-10-07 K23 piece 2 staged 3dac95e (pushed, ls-remote match): 6 cards in .pipeline/runs/k23, lint [] x6, URLs archived. Piece-2 wiring dispatched to forge@opus (KB 221→227, doLines 190→196, hummus flip, lint pin →196, k14:53 → deli_salads).
- 2026-10-07 K23 DONE a751bce (pushed, ls-remote + KB cmp match). Piece 2 wired 00e2847: KB 227, doLines 196, hummus flip, pin 196, k14:53 deli_salads. Fix (a) aliases: deli_salads +"is potato salad worth buying", +"how do i pick a chicken salad"; hummus +"is hummus worth buying". npm test 2229/0 (admin run), listMatchProbe 0 wrong, dry-run 227→196. dv critic SHIP r1 (Astra timed out → Sol fallback; its sandbox EPERM'd universeProbe, admin run green). Not migrated.
  K23 ship notes: C2 thin wins at 3 — "which crackers/popcorn/pretzels should i buy", "are pretzel sticks worth buying", "which snack aisle foods should i buy", "which hummus should i buy", "how do i pick a hummus". do-lines-review.md "80 cards" footer stale. prepared_meals/deli labels_decoded [] (R2-4 unmet). hummus opened-life homemade only (R2-5 unmet). crackers detail = animal crackers not graham; snack_bars granola-name line cut (truncated source). C14 spec command lacks the A13 k14 exemption. 6081f5c msg says R2 "5 MET", actual 4.
  NEXT: K24 frozen (6 cards) — needs spec .pipeline/specs/K24.md (planner) then sourcing.
- 2026-10-07 K24 started: researcher R1 sources dispatched → docs/sources/k24 (frozen_pizza, frozen_meals, frozen_fries, frozen_waffles, frozen_nuggets, frozen). Then planner spec K24.md, R2, forge.
- 2026-10-07 K24 R1 sources committed 5feed16 (25 files; pushed, ls-remote match). Planner@opus writing .pipeline/specs/K24.md (6 cards, one piece, pins 196→202, R2 list).
- 2026-10-07 K24 spec committed 014e27d (pushed, ls-remote+cmp match). Next: pre-check 0 (forge@opus) ∥ R2 sources (researcher).
- 2026-10-07 K24 pre-check 0 committed (A2–A19, genrows). R2 researcher still running.
- 2026-10-07 K24 R2 sources committed (11 files; 2 MET, 4 PARTIAL... R2-7 partial). Next: fold amendment (planner) → forge stage/wire.
- 2026-10-07 K24 A20 R2 fold committed (a289abc). Next: forge@opus stage+wire.
- 2026-10-07 K24 staging S1-S3 committed (ff673fe, 2d46057, 7a9a7a2); 6 cards lint/readability clean. Next: forge W wire.
- 2026-10-07 K24 DONE: feat 1d8e7c1 pushed corpus, 6 frozen cards, 202 cards/233 KB, npm test 2318/0, critic SHIP r1. Not migrated. Next: K25 close (universe probe, docs/plans/K2-COVERAGE-PLAN.md:239).
- 2026-10-07 K25 CLOSE b82d18f: universe 191/206, 0 wrong. Residue: 13 row-wording (cards exist, bare generic aliases need collision check), 2 uncarded (ginger/turmeric, pita/naan). Track K2 complete; next plan needs Devon. K5-K24 still NOT MIGRATED.

## FOR MAIN SESSION (Devon 2026-10-07): card stays on its own item
A card never redirects the shopper to another item or another spend (e.g. banana card saying 'spend the organic money on X'). It coaches how to shop best for THAT item only (banana: buy green, let them ripen). Banana card lives in the main repo's version; fix there, then add a lint check (cross-item redirect fails) and sweep every card. Corpus session did not touch it.
Also pending from corpus: live migration of K5-K24 (202 cards) was blocked by the permission classifier; dry-run clean. Devon runs: cd ~/kristy-corpus/server && node scripts/migrateCounterCards.js

- 2026-10-07 K3-0b SHIPPED 334ad72 (pushed, REMOTE-MATCH): listMatchProbe list_words + --strict, list-words.json 39 rows, k3-0 test. npm test 2322/0. Critic r1 FIX 1 (wrong id counted covered; fixed by admin), r2 SHIP. Builder corrected 10 guessed expect ids to probe-attached ids (critic judged all sensible). Not migrated. K3-1 dispatched forge@opus [T2].

- 2026-10-08 K3-1 wip 8eaed92 pushed (npm 2368/0, list-words 43/43). Admin ruling: K6 freeze handled by fixture mirror + k14 C11 amend (K14 precedent). Critic r1 FIX 3 majors: species aliases steal compounds (cod liver oil, red snapper soup, bird perch, shoe sole); bare clams/mussels/oysters pull smoked/frozen onto live-shellfish card; salmon cut aliases steal 'smoked salmon fillet'. Minor: k16 C9 exemption too broad. Round 2 (cap) with same forge. Fatty-fish clause dropped (no archived quote). Not migrated.

- 2026-10-08 K3-1 CLOSED: critic r2 SHIP 0/0 on f080cbe. Final: seafood_counter M3 fish/shellfish; white_fish 16 species via M3 + halibut steak(s); salmon fillet(s)/steak(s) on salmon_wild_vs_farmed; bare + fresh clams/mussels/oysters on clams_mussels_oysters (ruling: fresh = live); smoked shellfish stays farmed_fish_by_species; smoked salmon cuts on smoked_salmon. npm 2393/0, list-words 43/43, universe 191/206. Not migrated. Next K3-2 (trout/catfish/tuna_steak/swordfish; researcher first; tuna move will need the same K6 fixture mirror).

## NEXT TRACK (Devon 2026-10-08, via plan session): K-TIGHT, concise cards across the whole corpus
Devon on TestFlight 8: cards are bloated. Blueberries shows 5 "what to look for" + 5 "watch out"; nobody reads
that mid-aisle. "Get the full point across in as few words as possible... a few consolidated steps to pick the
best, not 5 and 5." Concise, but every item still covered. Devon approved the recommended shape:
- **`pick_steps`**: at most 3 steps per card, look_for + watch_out merged, each short enough to read at the shelf
  (target ≤ ~12 words). This is what the shopper sees first.
- **`science`**: ONE short paragraph (target ≤ ~60 words) behind "Go deeper", the why with the science.
- **Demote, never delete:** look_for / watch_out / detail stay in the KB as depth (CLAUDE.md "depth demoted
  not deleted"; voice rule 6 "rephrase never delete science"). New fields are ADDITIVE.
- Claim lock and no-treatment rule bind every rewritten line: tone only, trace to matched KB/archived source,
  no new claims. Card stays on its own item (no cross-item redirect, see section above).
- Pricing: no free/paid split inside a card. Ruling F (2026-10-02): counter is free after trial (full cards);
  shop mode is the paid door. So pick_steps and science are both free.
Scope: every card in the KB on `corpus` (incl. K5-K24 + K3), then the main-repo cards on merge.
Order: planner@opus writes the spec (field names, word caps, lint rules: `pick_steps` 1-3, length caps,
science single paragraph, presence on every card) → lint + test first → batch rewrite by section (forge@opus,
critic per batch) → dry-run. Blueberries is the worked example in the spec (note: K-analysis 2026-10-08 said a
blueberry card may be missing or sit under a berries id, so check that first).
Plan session owns: iOS render of pick_steps/science, server route passthrough of the new fields (main),
counter search-only (list rows under search bar removed). Corpus session: KB content + lint only.
Nothing migrates without Devon's go (self-check no UI run live). Not migrated.

- 2026-10-08 K-TIGHT STARTED (Devon go: run K steps back to back, not migrated until he says). corpus HEAD 948cc48 = origin/corpus (ls-remote). IN FLIGHT: planner@opus → .pipeline/specs/KTIGHT.md (fields, lint, blueberry example, section batches). Then: commit spec → piece L lint+tests (forge@opus) → batches by section, critic each → dry-run.
- 2026-10-08 K-TIGHT spec 070f299 pushed (ls-remote + cmp match). berries_picking owns blueberries. 18 batches B01-B18 / 202 cards, picks excluded, B06 produce pilot first, batches serial (one KB file). L1 lintPickSteps (caps 14w/step, 70w science), L2 ratchet ledger server/test/ktight.test.js. PLAN-SESSION NOTE: projectEntry/CARD_COLUMNS drop both fields and counter_cards lacks columns → SQL columns, passthrough, iOS render, then migrate. IN FLIGHT: scout (fixture key-freeze, import cycle) → L1 forge@opus.
- 2026-10-08 K-TIGHT L1+L2 wip 9c8d49c pushed (ls-remote match): lintPickSteps C1-C17 in counterCardLint.js, test/acceptance/ktight-l.test.js, test/ktight.test.js ledger DONE=[] + no-leak guard (projectEntry does NOT leak today). npm test 2419/0 admin run, probe 0 wrong. dv ask failed (codex sandbox EPERM + ab.chatgpt.com denied) → critic@opus instead. IN FLIGHT: critic r1. Next: B06 produce pilot (berries_picking).
- 2026-10-08 K-TIGHT L1+L2 CLOSED: critic@opus r1 SHIP 0 major / 4 minor on 9c8d49c. Ship notes: untested sub-branches (STEPS_NOT_CLOSED '?', SCIENCE_NOT_PARAGRAPH newline/numbered, STEPS_SHAPE >3/non-string, 2nd KT_REDIRECT regex); lintPick doc comment now sits above hasFirstPerson (counterCardLint.js:856-863). PLAN-SESSION: ktight.test.js no-leak guard goes red when passthrough lands — flip it then. Next: B06 produce pilot (forge@opus).
- 2026-10-08 K-TIGHT B06 wip 7ce88e0 pushed (ls-remote match): 12 produce cards, 3 steps each, step max 14w, science max 68w, 4 depth-only. Admin fixed C17 (read live berries → stripped clone). Trace path is docs/ktight/<batch>.md (spec). npm 2419/0, probe 0 wrong, dry-run 233→202. IN FLIGHT: critic@opus B06 (pilot; PATTERN findings feed later batches).
- K-TIGHT B06 SHIP r2 (critic@opus, 13c3453, 0 blockers). Ship notes: avocado nub "stuck fast = give it days" logged Partial (A1 says action sub-check lands full; Devon's call); frozen_vs_fresh science "locks in nutrients" light paraphrase of KB; stone fruit step 3 "dented" inferred from impact-injury text. Not migrated.
- K-TIGHT B07 SHIP r1 (critic@opus, cea277e, 0 blockers). Ship notes: root_veg science drops beet "root end left on"; leafy_greens step 3 generalizes 32°F/unwashed to all greens; root_veg step 2 drops carrot wilt; baking_soda science "ninety percent line" drops "circulating"; carrot "twist" (do line) vs KB "cut". Not migrated. Next B01.
- K-TIGHT B01 SHIP r1 (critic@opus, 367be44, 0 blockers). Ship notes: mercury science EWG line names only canned light tuna (KB also lists albacore; science at 70w cap, so adding it means trimming elsewhere: Devon's call); certifications "not quality" vs KB "not how good the fish is"; fresh_vs_frozen "Neither is a downgrade" loose antecedent. A1 widened: Partial applies to any card. Not migrated. Next B02.
- K-TIGHT B02 SHIP r1 (critic@opus, bd52fea, 0 blockers). Ship notes: smoked_salmon KB (pre-existing) says kippered = cold-smoked, but kippered is commonly HOT-smoked; fact-check the KB (why/short_answer/LD disagree); seafood_counter science sets two unrelated 85% figures side by side; canned_tuna S2 is a fact, not an action. Not migrated. Next B03.
- B03 meat (SHIP r1, 87a3a9d): butcher "coming down in price" ruled OK under rule 8 (relative, KB-verbatim), sits better as step 1; dry_brine 1% vs bt5 1.5% for big roasts (depth); bison "turns tough beyond medium" firmer than KB "can turn tough" (rule 7, Devon decides); 2 cards science-before-steps per A7.
- B04 poultry+eggs (SHIP r1, 0bbde9d): chicken_cuts_basics science "may carry none" softer than w2's rule ("may not carry any"); duck_meat S3 "Skip the ‘no hormones’ claim" could read as skip the duck ("Ignore"); egg_duck_quail steps copy buying_tips verbatim (allowed).

### K-TIGHT ship notes — B05 deli+cured + lint cure-allowlist (2026-10-08)
- Lint (6b7561f, r1 fix 50edad6): KT wrapper neutralises a closed list of preservation "cured/curing/cure" phrases before the shared claim lock; counterClaimLock.js untouched. r1 BLOCK (treatment tails slipped through) fixed with a fail-closed CURE_TAIL guard. Fail-closed side effect: benign tails like "cured pork for breakfast" will trip the lint and need a reword.
- Lint NOTE (predates K-TIGHT): the lock never caught "leaves arthritis uncured"; its `\bcured\b` misses "uncured" but matches "un-cured".
- B05 (085bde3, r1 fix b6e9802): turkey_bacon science now says "without added nitrate or nitrite" (critic r1 BLOCK).
- B05 NOTE: turkey_bacon and cured_pork `detail` plus labels_decoded "Uncured" carry the same unqualified wording in places; worth a later corpus pass.
- B05 NOTE: ham Sc3 "at least 17.0%" drops "protein" from the source phrase.
- B05 NOTE: deli_salads steps copy buying_tips nearly verbatim.
- B05 critic r2 SHIP (b6e9802). NOTE: turkey_bacon `detail` still reads "made without nitrate or nitrite" (no "added"); later pass.
- ⛔ ESCALATED (lint cure-allowlist, r2 of 2 cap, 50edad6): CURE_TAIL is a denylist of tail words straight after whitespace, so "The curing process, for arthritis.", "A curing agent of gout.", "Curing agents (for gout).", "Salt-cured, my eczema cleared." still mask the lock. Not live: corpus branch, unmigrated, and every card text also goes through a batch critic. Admin recommendation: replace the regex swap with an exact-sentence allowlist (the reviewed B05 sentences verbatim; anything else with cure-words goes to the raw lock), plus the 7 inputs and science-slot red tests. Probe: scratchpad probe.mjs.
- Lint NOTE: preservation phrase + a verb the lock never knew ("Cured fish fights inflammation") passes; the lock has no treatment-verb coverage of its own (shared/governed, out of scope).
- B08 dairy (aa632d7) critic r1 SHIP. NOTEs: whole_vs_reduced_fat_milk S2 "skim under half." could misread (source "under half a percent"); raw_kefir science "The yeast makes a trace of alcohol" drops w3's "may" (admin to restore after the lint forge); a2_vs_a1_milk S1 puts raw first but the who-should-avoid line lives only on raw_milk. Builder Partials: "cheaper per pound"/"for less" stay depth (rule 8); a2 bt3 "do better" benefit wording kept out of the new fields.

### Ship notes — K-TIGHT lint allowlist redesign (c35acc7), critic r1 SHIP
- NOTE: a treatment claim implied across two sentences still passes ("Got gout? Turkey bacon is still a cured product."); the question has no word the lock knows. Out of scope (lock coverage).
- NOTE: the allowlist is whitespace/quote-exact; a KB edit to an allowlisted sentence fails closed until the entry is updated (the stale-entry test catches it). Accepted rough edge.

### Ship notes — K-TIGHT B09 dairy case + plant milks (314e74a), critic r1 SHIP
- NOTE: oat_milk step 3 "formulations differ in stabilizer use" states generally what the source ties to the study; "can differ" would match step 2's hedge.
- NOTE: coconut_milk_beverage step 2 scopes "then the thickeners" to a sweetened carton; the detail says thickeners can be in any carton.

### Ship notes — K-TIGHT B10 label terms (c20b614), critic r1 SHIP
- NOTE: label_nonGMO_vs_organic pick_steps[1] "one seal covers both" is ambiguous; "the organic seal covers both" is clearer.
- NOTE: label_wild_vs_farm_raised science[0] credits COOL with requiring species; the card's own short_answer says the same (source-level imprecision, check the source).
- FLAG (outside corpus scope): label_nonGMO_vs_organic do line in server/lib/doLines.json says "paying for both is paying twice" — pre-existing; possible no-price tension. Devon's call.

### Ship notes — K-TIGHT B11 label cards (1a8f1b7), critic r1 SHIP
- NOTE: label_sugar_free_substitutes pick_steps[0] "under half a gram" omits "per serving" (science carries it; cap trim).
- Ruled OK: cold_pressed bt1 (which oils are worth pressing) withheld from the new fields as cross-item redirect per its tier_note; lead clause lands, stays in depth.

### Ship notes — K-TIGHT B12 (pantry, 27feb55 + r1 fix 49f98e2) — SHIP r2
- r1 BLOCK upheld: rice_arsenic S3 "Vary grains, such as oats…" was a cross-item redirect → S3 now bt1 "At home, boil it in plenty of water and pour the water off."; bt4 held in depth.
- NOTE: S3 is a cooking step in pick_steps, marked only by "At home,". Devon's call whether shelf steps may carry a home step.
- NOTE: bulk_bins_buying Sc1 "Dry staples … keep well in bulk" reaches dried fruit, which the card only calls best value; optional narrowing.
- NOTE: oats science drops detail's hedge ("nudges … up a little"); accurate as written.
- NOTE: B12.md S3 row says 12 words; it is 13 (card fine).
- Ruled clean: FDA 100 ppb infant cereal level stays in depth; "dark glass" traces to detail; oats 42/55/83 verbatim.

### Ship notes — K-TIGHT B13 (bread, cereal, pasta; a03db99) — SHIP r1
- NOTE: muesli science "so it is no longer raw" is an inference (card says plain is raw, some sold toasted); adds no concern.
- NOTE: pastries_muffins science "A muffin is a quick bread" drops detail's "The American" qualifier.
- Ruled clean: granola comparisons on muesli/breakfast_cereal are the cards' own subject, not redirects; gluten_free S3 → doctor per rule 3; "Danish" is a pastry type, not a brand.

### Ship notes — K-TIGHT B14 fermented (5aed18a, critic@opus SHIP r1)
- fermented_pickles S2 ("…since some makers add it") drops w2's "as a preservative"; logged in trace, terse but faithful.
- Ruled clean: fermented Sc2 "heats … mildly" (lint-forced from "treats"); kombucha "health warning statement" (label fact, verbatim); hub S2 vinegar + quick-pickles (own subject); natto ammonia / tempeh mold (verbatim quality checks). Depth holds (kombucha doctor line, "considered harmless", "live cultures", hub "open its own card" redirect) correct.

### Ship notes — K-TIGHT B15 pantry staples (a5c7b0d + r1 fix d2101ea, critic@opus SHIP r2)
- r1 BLOCK: trace lacked per-card Mapped/Depth-only ledger; vinegar 3 unlanded points. Fixed: ledger for all 13; vinegar Sc lands w2 (condensation <5 percent), balsamic 12-year moved to depth.
- Cap ruling (critic r2): depth-only cap counts WHOLE bt/w points (B14 convention); held clauses logged as "clause".
- Devon call: honey w1 (infant/AAP) and salt w1 (curing salt vs pink) are safety distinctions held in watch_out, not in pick_steps. If iOS ever shows steps without watch_out, they vanish.
- salt Sc "Salt with no added iodide must say so" — detail scopes to table salt; short_answer covers the wording.

### Ship notes — K-TIGHT B16 sauces/condiments/coffee/tea (fdb0725 + r1 fix b8370a4, critic@opus SHIP r2)
- r1 BLOCK: olives S2 dropped w1 "Some" (ferrous gluconate on all Greek-style). Fixed.
- tea Sc drops "usually"/"five" from "usually divided into five types": slightly firmer, no new claim.
- salsa S3 is Virginia-only (bt4); could move to science.
- coffee_beans S2 "A valve alone is not the full packaging specification." is a fact, not an action.
- canned_soup Sc lint-forced: "Low sodium is a fixed ceiling" (140 mg held in depth).

### Ship notes: K-TIGHT B17 (aba1f76), critic@opus SHIP r1, 0 blockers
- bottled_water Sc4 "unless the water was then processed" is wider than the detail's "unless purified". The lint forced it (KT_CLAIM_DETOX blocks "purified"). Strictly, only purified water lifts the community-water label requirement. Devon: accept, or allowlist "purified" for this sentence?
- bottled_water steps never name the process words. The decision line and labels_decoded still carry "purified".
- Borderlines cleared by the critic: "sparkling or not", "city system", "true and empty", coconut milk contrast (definitional, no redirect), potato_chips "potato crisps" (verbatim from detail, no brand), snack_bars "same guide" (verbatim), popcorn S3 (bt2, projected).

### Ship notes: K-TIGHT B18 (d0f7367), critic@opus SHIP r1, 0 blockers
- meals Sc3 "at least 18 percent cooked deboned poultry" leaves out the "or 2 oz., whichever is greater" clause. It is still true as a floor, and the 2 oz figure stays in labels_decoded and detail.
- fries Sc3 "Frying first drives water out" can read as an order of steps. The source means frying is mainly drying the potato out. Devon may want to reword it.
- hub Sc2 drops "5°F at most" (logged Partial). bt3 still shows it on the card.

### K-TIGHT track status (2026-10-08): all 18 batches DONE, all critic SHIP, corpus HEAD d0f7367 pushed
- 202 cards carry pick_steps and science. At d0f7367: npm test 2422/0, probe no wrong matches, dry-run 202 placed, nothing written.
- NOT MIGRATED. Waiting for Devon's go. Main deploy also needs counter_cards_ktight.sql applied (plan session).
- Next queued: sectionRules.json, the peer ask from the plan session. Not started.

## K-TIGHT polish P1 (ce34bd8) — critic@opus SHIP r1
- Ship note: the B07 trace has duplicate citations (root_vegetables S3 cites bt6 twice plus a stale "twist" DO cite; leafy_greens S3 cites bt5/bt6 twice). This is trace tidiness only.
- Ship note: leafy_greens says "near 32°F", where bt5 says "as close to 32°F as the refrigerator gets". Devon's eyes.

## K-TIGHT polish P2 seafood (611890b) — critic@opus SHIP r1
- B02.md seafood_counter Sc1 cites "D" but the content comes from `why`; trace only.
- salmon S2 drops bt1's "that has been in transit" qualifier ("often" kept). canned_tuna S1 says "Read the front", a location the fields don't name. certifications S2 "not the fish" is less clear than w2's "not how good the fish is". Devon's eyes.
- GAPS: kippered = hot-smoked?; canned_fish bt5/bt6 duplicate; mercury EWG albacore (science at cap, Devon's call).

## sectionRules.json (forge@opus)
- Admin fix: meat rule restored the hedge "not color alone" (source says "not the color alone").
- Open for Devon: bulk_pantry rule covers bins only; if the shop section also holds cans and jars, no bin rule fits them. eggs_dairy omits the egg pack date (eggs only).
- 2026-10-08 polish state: P3 meat+deli 7632d29 pushed (4 changed/21 kept, GAPS +4: dry_brine 1% vs 1.5%; turkey_bacon/cured_pork "added" missing; organ_meats no case check; deli_salads steps copy bt), critic r1 running. sectionRules r1 fix 5abe738 pushed (remote read back), critic r2 running; on SHIP SendMessage hash to plan session uds:/tmp/cc-socks/15242.sock. P4 B04 forge running. Next: P5 B08+B09, P6 B10+B11, P7 B12+B13, P8 B15+B16, P9 B14+B17+B18. Not migrated.
- sectionRules critic r2 SHIP (5abe738); hashes eb23866+5abe738 sent to plan session. Notes: eggs_dairy "little definition" drops "or no"; bulk_pantry rancid check is a fact not an action; seafood "cooked apart" terse.
- P3 meat+deli critic r1 SHIP (7632d29). Notes: butcher S3 "silverskin off" drops "from a tenderloin or ribs" (pre-existing); butcher S3 at 14w cap.
- 2026-10-08 sectionRules r3 152b8f3 (main-compatible sources) critic@opus SHIP r3; hash sent to plan session. Notes: frozen sourced from produce picks (re-source if a frozen card lands on main); test checks ids vs local KB only.
- 2026-10-08 K-TIGHT polish P4 (9c7a52a) critic@opus SHIP r1. Note: egg_feed science drops "several" from w1 "several unnamed suppliers" (hedge "often" kept). P5 B08+B09 forge running.
- 2026-10-08 K-TIGHT polish P5 dairy (a9c090c) critic@opus SHIP r1. Notes: B09.md oat_milk S3 word count says 11, is 12 (ledger only); whole_vs_reduced_fat_milk S2 milkfat before S3 flavored-sugar line while S3 says "before the fat one" (order tension, Devon); S1 "Check the date:" then cream-top half not about date (wording). No B08 ship notes found in handoff. P6 B10+B11 forge running.

## Paused 2026-10-08 (Devon: "we pick up tomorrow")
- P6 labels committed+pushed c5c7c36 (REMOTE_MATCH). critic@opus r1 was dispatched; its verdict is NOT logged here, so treat P6 as unreviewed and re-dispatch the critic if no SHIP note follows this line.
- P7 forge (B12+B13) was dispatched and may have left UNCOMMITTED edits in server/kristy_perimeter_kb.json + docs/ktight/B12.md, B13.md, POLISH.md, GAPS.md. On resume: `git status --porcelain`; if dirty, run the verify block (npm test 0 fail, probe 0 wrong, diff only pick_steps/science, dry-run 202 placed), then commit "wip: K-TIGHT polish P7 ... Pre-critic. Not migrated." and dispatch critic. If checks fail, revert those files and re-dispatch P7.
- Then P8 (B15+B16; coffee step is a fact, a B16 note), P9 (B14+B17+B18; fries Sc3, meals 2 oz, bottled_water notes), then ship coordination with the plan session. Not migrated.
- P6 critic@opus r1: SHIP (c5c7c36, 2426/0 re-run by critic). Supersedes "P6 unreviewed" above. Note: artificial_color w3 (other regulators did not follow EU) is regulatory more than "label nuance"; allowed reason, ledger 1/2.
- P7 grains+bread committed+pushed (see git log "K-TIGHT polish P7"), verified 2426/0, probe 0 wrong, dry-run placed. Supersedes the "P7 may be uncommitted" line. NEXT: critic@opus r1 on it with forge borderlines: whole_spices S3 kitchen step; dried_herbs S3 near-copy of do line ("Treated by irradiation"); bagels S1 drops "without a process label"; pretzel_bread+bagels 2 baker-question steps (GAPS logged); oats S1 "whatever the cut" vs S2 flavored packets. Then P8, P9.
- 2026-10-08 resume: tree clean, HEAD 4b3d54c = origin/corpus. IN FLIGHT (parallel): critic@opus r1 on P7 (4b3d54c); forge@opus P8 (B15+B16, uncommitted edits to KB + docs/ktight). Then: commit P8 wip → critic → P9 (B14+B17+B18). Not migrated.
- K-TIGHT polish P7 (4b3d54c) critic@opus SHIP r1, 0 blockers (2426/0, probe 0 wrong). Notes: whole_spices S3 + dried_herbs S3 near-repeat their do lines; whole_spices S3 is a kitchen step (same as rice_arsenic, Devon's call); packaged bagels/pretzel bread have no shelf read, every step needs a baker (GAPS).
- P8 pantry+sauces committed 2030f9d (pushed, ls-remote = HEAD, remote KB match): 13 changed/14 kept, admin-run 2426/0, probe 0 wrong. IN FLIGHT: critic@opus r1 on P8; forge@opus P9 (B14+B17+B18, uncommitted). Then commit P9 → critic → track done, report to Devon. Not migrated.
- K-TIGHT polish P8 (2030f9d) critic@opus SHIP r1, 0 blockers (2426/0, probe 0 wrong). Notes: statement steps remain on seaweed S2, olives S2/S3, salsa S2 (action forms proposed: seaweed "Pass on a package that says only seaweed; the kind is unnamed."; olives "Read Greek-style as near-ripe fruit in brine; some are air-darkened."; salsa "Put a fresh cold-case tub straight back in the refrigerator."); jam S3 + hot_soy_sauce S2 half statement; salsa science ends on a Virginia-only label fact (scoped, but the one state line in a science paragraph).
- P9 fermented+drinks/snacks+frozen committed 7470082 (pushed, ls-remote = HEAD, remote diff empty): 7 changed/18 kept, admin-run 2426/0, probe 0 wrong, dry-run 202 placed. bottled_water "purified" left (lint) = Devon's call, in GAPS. IN FLIGHT: critic@opus r1 on P9. Then track done, report to Devon. Not migrated.
- K-TIGHT polish P9 (7470082) critic@opus SHIP r1, 0 blockers (2426/0, probe 0 wrong). Notes: bottled_water science "then processed" is wider than source "unless purified" (fix options: let KT_CLAIM_DETOX accept "purified" on this card, or "then treated by one of those processes"); frozen hub science "0°F or below, and 5°F at most" verbatim bt3 but reads self-contradictory in sequence.
- K-TIGHT POLISH TRACK DONE (P1-P9 all critic SHIP). Awaiting Devon: migration go (K5-K24 + K-TIGHT, 202 cards), counter_cards_ktight.sql on main (plan session), ship-note triage. Not migrated.
- 2026-10-08 18:1x: Devon "go live" + "whatever is best for the fixes". bottled_water Sc4 -> "unless it then meets a process-named standard" (3636f40, pushed, 2426/0). MIGRATED from corpus 3636f40: 202 curated upserted (93 inserted, 109 updated), retired 3 generated rows; live read-back curated 202 + generated 1 = 203. K-TIGHT pick_steps/science NOT live: live column counter_cards.pick_steps does not exist (counter_cards_ktight.sql unapplied; K-b code cf20fd8 is on origin/held only, corpus cardToRow doesn't write the fields). To finish: plan session lands held on main + Devon applies the SQL, then re-run migration from a tree with K-b cardToRow + corpus KB. UI-run check: pgrep unavailable in sandbox; last DerivedData test log Oct 7 18:21. Node needs NODE_USE_ENV_PROXY=1 + allowed_domains ugybalmsmkvoemxnhpwn.supabase.co to reach Supabase. Devon 2026-10-08: route work to Codex, Claude limit nearly hit.
- Plan session (peer msg, unverified here): corpus 3636f40 merged into kristy main as 73a1854 (2440/0 reported), backed up to origin/held; main unpushed until Devon applies counter_cards_ktight.sql, then plan session re-migrates from main. Corpus session stood down.

## 2026-10-11 K-AUDIT polish 88d030f: critic@opus r2 SHIP (2440/0, probe 0 wrong)
- Ship notes: statement steps remain (not in diff): popcorn S2, label_nonGMO_vs_organic S2, natto S2. 7 cards down to one step (beans_dried_vs_canned, label_cage_free, produce_picking_ripeness, pretzel_bread, canned_coconut_milk, deli_salads, frozen).
- Next: Devon applies supabase/counter_cards_ktight.sql in Supabase SQL editor (no DB creds here) -> push kristy main -> re-migrate from main. Not migrated.
