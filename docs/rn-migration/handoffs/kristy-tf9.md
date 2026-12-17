# Kristy plan session — TF9 handoff (written 2026-10-08)
State at write: kristy main clean a9a2b3a (= what was pushed; origin/held not resolved locally).
kristy-ios: at least 5 modified screenshots in docs/plans/shots/ (a2-*, a5-*), likely from the TF8 Q run, NOT committed.
Commit them first (cold-start rule). Nothing built this session.

## TF9 approved by Devon 2026-10-08 ("go with recommended")
1. Shop mode: drop the section header; keep the section strip (produce → meat → eggs → fish) as the label.
2. General knowledge (rule) cards: ONE at the top of the section, ONE at the bottom ("before you leave") when the
   section has a second rule. Supersedes TF8 G1 header-only placement.
3. Seal top-left bigger in shop mode AND on home with a list (~1.5x today; check on screenshot).
4. Home "Continue shopping" button: designer@opus first (2-3 options, paper/green brand), then build.
5. Counter: search-only; remove the list-item rows under the search bar.
6. Card render: iOS shows `pick_steps` (≤3) + `science` paragraph behind "Go deeper", plus server route
   passthrough on main, once the corpus session (K-TIGHT, see kristy-corpus.md) defines the fields.
Flow: planner alignment blocks → forge@opus (ui) → critic → one Q run → TestFlight.

## Pricing (Devon asked 2026-10-08)
Ruling F stands: counter + scans free after trial, shop mode paid. Server still strips why/look_for/watch_out
for free viewers (pricing build not landed). Devon floated a daily counter search limit; admin recommended
against (counter is KB-only, zero serving cost, it's the trust hook). Devon has not ruled; do nothing unless he does.

## Built + uploaded 2026-10-08 (TF10 upload: ARCHIVE + EXPORT SUCCEEDED, "Upload succeeded" 03:09)
ios main 4583106 pushed (ls-remote match). kristy: K-b cf20fd8 on held only; origin/main untouched. Not migrated.
Pieces, all critic@opus SHIP: SH 0173014, HS 1de3f4f, CS 82ea0f6+1779f10, K-a f0e6818, H-CS ddccd47, Q 4583106.
Build number not read back (project says 4; cloud signing assigns ASC number) - check ASC.
Q run: 41 exec / 34 pass / 2 fail / 5 skip (attach 429). Both fails = stale test queries, fixed + recompiled, NOT re-run.
AppStoreShots/CalmShots edited, unrun. No simctl shots of mid-trip button / shop / counter taken (attach bucket exhausted).

## Ship notes for Devon
- Placeholder copy: "TRIP IN PROGRESS", "Continue shopping · N left", "BEFORE YOU LEAVE".
- H-CS: ready state kept 4pt corner (brief option B said 12pt) - HomeSurface.swift:105.
- Single-section list shows no section name (strip hidden at 1 group).
- K-b: apply supabase/counter_cards_ktight.sql BEFORE kristy main deploys; K-b is on held only. Migration needs approval.
- K-a: Go deeper can open empty on a card with steps but no science until "The full read" (CounterCardView:395-404); unreachable until K-b ships. "Instead" outside Go deeper.
- HS: >=1.45x met by visible seal (30->45), not id frame (44->45); 1.5 factor repeated 3x.
- CounterSectionScreen unreachable; EssentialsCache.swift:9 comment stale; counter.md loading table stale; free users reach 8 essentials only by asking.
- counter_card_fields.sh not in run_all.sh; CounterUITests shelfReady now unused.
- Owed: AX5 shots of new surfaces; re-run of 7 ShopModeShots tests (2 fixed + 5 skipped) once attach bucket recovers.
- CB (ios e46bc7d, critic@opus SHIP r1): testSectionsRenderUnderTheAskField passes on loading/failed too (waits only for eyebrow; pin one counter.section.* button); SectionCard shows shortcut questions on the index (Devon may want rows only); essentials cache warms after sections load.
- SR-route (kristy 1807290 on held, critic@sonnet SHIP r1, 824/0 main): no HTTP-level route test (handler is one line); loader cache lives for process lifetime (redeploy reloads).
- SR-ios (ios 8949dca, critic@opus SHIP r1): fetched flag set before await (cancelled fetch sticks to fallback for that session); tap target now head only, not whole card; checks uncapped body vs rule held at XXXL (check can render larger at AX); no test asserts served-rule rendering / shop.rule.check.<n>. Forge ran with sandbox disabled (writes under Kristy/ + .dd-cb).
- Waiting: corpus session's sectionRules.json hash -> cherry-pick to kristy main, npm test, push held. Until then every section shows the old first-sentence fallback.
- sectionRules.json landed kristy f536ff6 on held (corpus 152b8f3, critic@opus SHIP r3), 828/0 on main 2026-10-08. Not live: origin/main 2caa6a6; main deploy needs counter_cards_ktight.sql applied first. Corpus notes: frozen sourced from produce picks (pick_frozen_peas/broccoli) - re-source if a frozen card lands; content test checks ids against local KB only; eggs_dairy "little definition" drops "or no"; bulk_pantry rancid check phrased as fact.
