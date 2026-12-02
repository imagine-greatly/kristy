# Plan: vetted brands ("Kristy approved"), pilot build

Concept locked by Devon 2026-12-02 (memory `kristy-vetted-brands-concept.md`). Planner: pb-planner. Status: AWAITING DEVON APPROVAL. Nothing dispatched.

## Scout first

Admin runs these before any spec is written. Every dv spec below gets its `## Contract` and ANCHORs from the answers; none is dispatchable until they return.

1. `dv ask --role scout "Which server tests stringify a whole KB entry or walk every string field (stringsIn, JSON.stringify(entry), Object.values) and assert no brand name or proper noun? Give file:line and the regex for each. Check all 27 files under server/test that match /brand/i plus server/test/universeProbe.test.js." --cd /Users/m1/kristy`. This decides whether S2 has to add `vetted_brands` to an exclusion list.
2. `dv ask --role scout "Is there an allowed-keys list or schema check for KB question entries in kristy_perimeter_kb.json (an unknown key would fail)? Which per-entry lints run over every KB entry in the suite and in scripts/migrateCounterCards.js? Does the migration upsert every cardToRow key, and does its dry-run diff compare jsonb arrays?" --cd /Users/m1/kristy`
3. `dv ask --role scout "How were supabase/counter_cards_ktight.sql and supabase/counter_cards_family_delta.sql applied to live Supabase: a script, psql with a DB URL from server/.env, or the dashboard? Quote the commit or doc that records it." --cd /Users/m1/kristy`
4. `dv ask --role scout "In docs/sources/<batch>/*.md, where is the source URL recorded (front matter key or first line)? Is there an existing script or test that greps cited URLs against docs/sources? Name the best existing archive batch to copy for format." --cd /Users/m1/kristy`
5. `dv scout "DeckRow mark cases; DeckBlock init; ShopDeckItemPageTests assertions on block order or blocks[0].label; CounterCard CodingKeys; CachedCardSummary allowedWireKeys, init(card:), encode(to:); how Tools/checks/summary_cache_fixtures.swift is run" --terms DeckRow,DeckBlock,CounterCard,CachedCardSummary,allowedWireKeys --cd /Users/m1/kristy-ios`
6. Pattern examples (one per category): migration = `supabase/counter_cards_ktight.sql`; passthrough test = `server/lib/ktightPassthrough.test.js`; entry lint = `lintPickSteps` (`server/lib/counterCardLint.js:1630`); iOS optional free field = `pickStepsWire` (`CounterModels.swift:130`, `CounterSummaryCache.swift:95/114/158/186`). Scout confirms nothing already does part of this (grep `vetted|approved_brands|brand_recs` in both repos).

## Intent

A shopper opens the chicken card and, right above "What to look for", sees "Kristy approved": three to five real, small, independent brands (Pasturebird first), each with one line saying which of the card's own rungs it meets. The moment that must land: the shopper can name a brand to look for on the shelf, and every name is one Kristy can stand behind from a fetched source.

Underlying need: the rungs teach the label, but a shopper still has to translate "100% grass-fed, AGA seal" into a package on a shelf. Named brands close that gap.

## Non-goals

- The ~55-card compression and the produce fold to 4 cards. Separate later plan; the compression map needs Devon's review first.
- Brands on the cards beyond the four pilot cards (rollout is the next plan, built from this pilot's pattern).
- Brands in list compose, offers, the scan card, chat, or anything a model writes. `counterGenerate.js`, `prompts.js` and `listVoice.js` stay as they are: models never name brands, so no brand name can be invented.
- Brand logos, links, prices, "where to buy", affiliate anything.
- Family and pick entries carry no brands.

## Decisions the plan makes (defaults)

**(b) Free or paid: FREE.** PRICING-MODEL §0 ("After the trial the Counter stays free: full cards") and §4 "Counter: free, full cards, ask nowhere". The code already serves whole cards free: `server/lib/counterCards.js:600-610` `summarize()` returns the full card, and `paidBoundary.test.js:1` says "Counter cards are free in full." `vetted_brands` is not added to `DEPTH_FIELDS`. No rule conflicts. One stale line conflicts with the code, not with this: CLAUDE.md Money "Today server: ... paid `why`/`look_for`/... stripped pre-wire `summarize()`/`forViewer()`". P1 rewrites it to what is true now, which also pays for the CLAUDE.md character budget.

**(c) Field shape.** KB question entry key `vetted_brands`, projected verbatim onto the card, column `counter_cards.vetted_brands jsonb not null default '[]'`:
```
"vetted_brands": [
  { "name": "Pasturebird",
    "why": "Certified Humane pasture-raised chicken, moved to fresh grass daily.",
    "source": "https://certifiedhumane.org/whos-certified/",
    "owner": "<ownership note from a fetched page>" }
]
```
- `name` and `why` are what the shopper sees. `source` and `owner` are carried for audit and the claim lock and are not rendered.
- Order is authored order (anchor first) and is never re-sorted.
- Empty or absent means no brand cleared the bar. That is an honest state, the same way `instead: null` is.

**Lint, `lintVettedBrands(entry)`** in `server/lib/counterCardLint.js`, modelled on `lintPickSteps`. An empty result passes. An absent key or `[]` passes.
| code | fails when |
|---|---|
| VB_SHAPE | not an array, or length outside 3-5 (1-2 fail; see D3) |
| VB_KEYS | an item's keys are not exactly name, why, source, owner, or any value is empty after trimming |
| VB_DUP | the same name appears twice on one entry (case-insensitive) |
| VB_NAME_LONG | name is over 40 chars [PLACEHOLDER] |
| VB_WHY_SHAPE | why is over 20 words [PLACEHOLDER], does not end in ".", or contains "?" or a newline |
| VB_FIRST_PERSON / VB_EM_DASH / COPY_BRITISH | reuses `hasFirstPerson`, the em-dash check and `britishSpellings` |
| VB_PRICE | `/\$\|\bprices?\b\|\bcheap\|\bcosts?\b\|\bafford\|\bdeal\b\|\bsale\b/i` |
| VB_NEGATIVE | `/\b(than\|unlike\|other brands?\|big brands?\|competitors?\|worse\|inferior\|beats?)\b/i`. Absence facts about the brand's own food ("no antibiotics") stay allowed, pinned by a test |
| VB_OTHER_NAME | `nameables(why)` returns a name that is neither inside the brand's own name nor in `CERTIFIER_NAMES` [list from R1 + the card's rungs] |
| VB_RUNG | why shares fewer than 2 content tokens (lowercase, 4+ letters, a small stopword set) with the entry's decision + pick_steps + buying_tips + tier_note [PLACEHOLDER 2] |
| VB_SOURCE | source does not match `^https://` |
| VB_OWNER_BLOCKED | name or owner matches `CONGLOMERATE_OWNED` (seeded from R1's ownership screen) |

Corpus-level checks go in a test, not the lint:
- every `source` URL appears verbatim in a `docs/sources/brands/*.md` file;
- no brand name appears in another card's `why`;
- `vetted_brands` is in `PICK_FORBIDDEN_FIELDS`;
- `contradictions()` and `REPEATED_CLAIM_FIELDS` do NOT read `vetted_brands`. Two brand names would otherwise fire CONTRADICTION_EXCLUSIVITY on cards with an exclusive verdict.

**(d) Stance rewrite and the CLAUDE.md budget.** CLAUDE.md is at 20,998 of 21,000 chars, so the edits must net to zero or less:
- `:74` "small over big, unnamed;" becomes "small over big, named;" (-2 chars).
- The stale Money bullet "Today server: free summary ... `summarize()`/`forViewer()`." (about 230 chars) becomes "Today server: whole card free (`summarize()`/`forViewer()` pass depth; `paidBoundary.test.js`)." (about 95 chars).
- New Counter bullet: "`vetted_brands`: 3-5 independent brands, positives only, each fits a rung, archived source, free; `lintVettedBrands`." (about 120 chars).
- Net is about -17 chars. Check with `wc -m CLAUDE.md` ≤ 21000.
- `:97` (#9, negative claims only) stays as it is, because it is still true. `:148` ("generic offers never typed brands") is about list offers, which are a non-goal here, so it stays.

Live or history, for each grepped file:
| file:line | class | action |
|---|---|---|
| CLAUDE.md:74, Money "Today server" | live | P1 rewrite |
| CLAUDE.md:97, :148 | live, still true | keep |
| docs/DECISIONS.md:13, :47-48 (#5), :61 | live | P1 rewrite, plus one line `2026-12-02: brands unnamed -> 3-5 vetted independent brands per card, Devon locked vetted-brands concept` |
| docs/DECISIONS.md:1528 (#9) | live, still true | keep |
| docs/CLEAN-PICK-PLAN.md:97, :150-157, :186, :911 | spec, live under the current-truth rule | P1 rewrite. Cornucopia scorecards may now be cited as the positive source for a vetted brand, never to rank a brand down |
| docs/CLEAN-PICK-PLAN.md:235, :267, :413, :741, :781, :896 | executed piece criteria about copy fields | keep. Still true: copy fields other than `vetted_brands` name no brand |
| docs/CARD-ALIGNMENT-PLAN.md:76-77 (D6) | spec | admin edit: "Copy fields are brand-free except `vetted_brands`." |
| docs/CARD-VOICE-RUBRIC.md:3, :25 | live | admin edit: "no negative brand claims"; "brands only in the vetted list" |
| VOICE_SPEC.md:451, kristy-ios/CLAUDE.md:880, kristy-ios/docs/ios-specs/counter.md:727 | live, still true (criticism and negative claims only) | keep |
| kristy-ios/docs/KRISTY-PINNACLE.md:120 | live | admin edit: "no named brand outside the vetted list" |
| server/lib/counterGenerate.js:184, prompts.js:271, listVoice.js:22-35 | model and list side | keep, because models still never name brands |
| memory kristy-clean-pick-rule.md, kristy-shop-cascade.md, MEMORY.md lines for both | memory | admin rewrites in place |

The lock change is not done until `grep -rniE "unnamed|never (a )?(named? )?brand|no brand (is ever )?name|brand-free"` over both repos and the memory directory shows only the rows marked keep.

## Pieces

Order: P1 and R1 start at once (parallel-safe, disjoint files and verification). Then S1, S2, S3 in sequence (they share the server suite). I1 runs alongside S2 (different repo, different checks). I2 runs after I1. Then the admin ship steps.

---

## Stance rewrite [T1]

### P1. Rewrite the unnamed-brands stance in place
- Owns: `/Users/m1/kristy/CLAUDE.md`, `/Users/m1/kristy/docs/DECISIONS.md`, `/Users/m1/kristy/docs/CLEAN-PICK-PLAN.md`
- **Done means:**
  - Given CLAUDE.md after the edit, when `wc -m CLAUDE.md` runs, then the count is ≤ 21000, and line 74 reads "small over big, named;".
  - Given the three files, when the grep from (d) runs, then the only hits are the rows marked keep.
  - Given HEAD~1, when `node server/scripts/claudeMdSplitCheck.js HEAD~1` runs, then it passes.
  - Given DECISIONS.md, then #5 states the rule: 3-5 small, family-owned or independent brands; never conglomerate-owned; each fits the card's rungs; each claim from a fetched source; positives only (#9).
  - DECISIONS.md carries exactly one dated history line.
- **Out of scope:** card content; code; the admin-edit files.
- **OK rough edges:** the wording of #5 may run one sentence longer than the old one.
- **Ship bar:** CLAUDE.md is over 21000 chars; a bold directive is lost; old and new text sit side by side.
- **Route:** dv T1 (fallback forge@sonnet [T1]). Copy from the exact old→new text above.
- **Parallel-safe:** yes (with R1).
- **Dial:** P1. Prose only.
- **Independent check:** `wc -m`, the grep, and `claudeMdSplitCheck.js`.
- **Dispatch:** the spec is written after scout to `/Users/m1/kristy/.pipeline/specs/vb-p1.md`, with old→new taken verbatim from (d). Then `dv check` → `dv route T1 --plan /Users/m1/kristy/.pipeline/plans/vetted-brands.md` → `dv build`, then critic@sonnet `FIDELITY required`. The admin does the admin-edit rows in the same commit series (main, one line each).

---

## Brand research [research, no code]

### R1. Verify the pilot brands and screen ownership
- What it is: for chicken, beef_grassfed_vs_grainfed, egg_labels and berries_picking (D4), take candidates from the scratch shortlist and pilot files. For each one:
  - open the certifier directory or standard page;
  - open an ownership page (parent company, PE or public status);
  - quote the card rung it meets;
  - record reach (national retail, ships, or regional pickup).
  Also re-screen the five flagged brands (Maple Hill/Horizon, Wild Planet/Bolton, Vital Choice/1-800-Flowers, Siete/PepsiCo, Siggi's/Lactalis) and the anchors' own ownership (Pasturebird, Force of Nature, Safe Catch, Painterland Sisters, Nancy's). Results only; no card edits.
- Owns: `/Users/m1/kristy/docs/sources/brands/` (new): one archived page per fetched URL in the format scout Q4 names, plus `/Users/m1/kristy/docs/sources/brands/pilot-verified.md` (rows: card, name, rung quoted from the KB, draft why, source URL, archive file, owner, owner source URL, reach, verdict CLEARED/HELD + reason).
- Inputs (read-only): `/private/tmp/claude-501/-Users-m1-kristy/658a816d-2196-4bb4-915e-8da0e13b4d71/scratchpad/{brands-shortlist.md,brand-candidates-pilot.md,brands-poultry-eggs.md,brands-meat.md,brands-seafood.md,brands-dairy.md}` and the four KB entries.
- **Done means:**
  - Given pilot-verified.md, when each source URL and owner source URL is grepped in `docs/sources/brands/`, then every one is found verbatim.
  - Every quoted phrase is found verbatim in its archive file.
  - Every CLEARED row names an owner from a fetched page.
  - Each pilot card has 3-5 CLEARED rows, or a line saying how many cleared and why (feeds D3).
  - The ten re-screened brands each carry owner and source.
- **Out of scope:** other cards; writing to the KB.
- **OK rough edges:** regional-only rows are recorded with reach and left for D2.
- **Ship bar:** any URL or quote that cannot be found in the archive (memory: forges have invented URLs); any CLEARED brand with a conglomerate, public-company or PE owner without that being flagged.
- **Route:** docs@sonnet with exa and Firecrawl (`.gov` returns 403 from this Mac; use govinfo.gov or law.cornell.edu). Critic: critic@opus re-greps every URL and quote and opens 5 random URLs live.
- **Parallel-safe:** yes (with P1).
- **Dial:** P2. External unknowns (ownership, certifier listings) would otherwise freeze the S3 spec.
- **Independent check:** the URL and quote grep against `docs/sources/brands/`, plus 5 live re-fetches by the critic.
- **Dispatch prompt:**
```
agent: docs  model: sonnet  [T1]
[new-file] /Users/m1/kristy/docs/sources/brands/pilot-verified.md and one archive .md per fetched URL in /Users/m1/kristy/docs/sources/brands/ (format: copy the batch scout Q4 names)
Task: verify brand candidates for KB entries chicken, beef_grassfed_vs_grainfed, egg_labels, berries_picking in /Users/m1/kristy/server/kristy_perimeter_kb.json (read decision, pick_steps, buying_tips, tier_note only).
Bar: small, family-owned or independent; not owned by a conglomerate, public company or PE fund; fits a rung the card states (quote the rung). Fish bar: wild, minimal ingredients. Positives only. No prices.
Sources: fetch every page live with exa or Firecrawl and archive it; never cite a URL you did not fetch this run. Open the certifier directory for every certification claimed.
Also screen ownership for: Pasturebird, Force of Nature, Safe Catch, Painterland Sisters, Nancy's, Maple Hill, Wild Planet, Vital Choice, Siete, Siggi's.
Candidates: scratch files listed in the plan R1 inputs.
Verify: for every URL in pilot-verified.md, `grep -rlF "<url>" /Users/m1/kristy/docs/sources/brands/` returns a file; for every quote, `grep -F` finds it in that file.
Do not edit the KB or commit; the admin commits.
Report ≤30 lines: per card CLEARED count, HELD with reason, ownership findings that conflict with anchors.
```

---

## Server field [T1]

### S1. Schema, projection and passthrough for `vetted_brands`
- Owns: `/Users/m1/kristy/supabase/counter_cards_vetted_brands.sql` (new), `/Users/m1/kristy/server/lib/counterCards.js`, `/Users/m1/kristy/server/lib/schemaContract.test.js`. Acceptance test `server/test/acceptance/vb-1.test.js`, written by the planner in the spec.
- Change:
  - SQL: `alter table counter_cards add column if not exists vetted_brands jsonb not null default '[]'::jsonb;` plus a comment saying FREE.
  - `projectEntry`: add `vetted_brands: Array.isArray(entry.vetted_brands) ? entry.vetted_brands : []` beside `pick_steps`.
  - `contentUnits`: push each brand's name and why as field `vetted_brands`, so the migration's losslessness check covers them.
  - `CARD_COLUMNS`: append `vetted_brands`.
  - The legacy-select fallback (`:688-691`) also drops `vetted_brands` when the column is missing, mirroring family/delta.
  - `fullCard` in schemaContract gains `vetted_brands: []`.
- **Done means:**
  - [test] C1: Given a KB entry with 3 brands, when `projectEntry` runs, then `card.vetted_brands` deep-equals them; when `cardToRow` and then `rowToCard` run, the value survives.
  - [test] C2: `CARD_COLUMNS` includes `vetted_brands`.
  - [test] C3: Given a guest, when `forViewer` runs, then `vetted_brands` is present, and `DEPTH_FIELDS` does not include it.
  - [test] C4: Given an entry without the key, then `vetted_brands` is `[]`.
  - [test] C5: Given a select error naming `vetted_brands`, when `selectCards` runs, then it retries without the column and returns cards.
  - `cd server && npm test` gives 0 fail.
- **Out of scope:** lint, content, iOS.
- **Ship bar:** schemaContract red; any existing card's other fields changed.
- **Route:** dv T1 (fallback forge@sonnet [T1]). Mechanical mirror of ktight and family/delta.
- **Parallel-safe:** no (server suite).
- **Dial:** P1.
- **Independent check:** `schemaContract.test.js` (an undeclared column fails) and `ktightPassthrough`-style C1-C3.
- ANCHORs for the spec: `server/lib/counterCards.js:455-460` (instead/pick_steps projection), `:672-679` (CARD_COLUMNS), `:688-691` (fallback), `server/lib/schemaContract.test.js:130-136`, `server/lib/ktightPassthrough.test.js:51-56`, `supabase/counter_cards_ktight.sql:9-11`.

### S2. `lintVettedBrands` and its corpus test
- Owns: `/Users/m1/kristy/server/lib/counterCardLint.js`, `/Users/m1/kristy/server/scripts/lookfor/addCard.mjs` (line 78: add `...lintVettedBrands(e)`), `/Users/m1/kristy/server/test/vettedBrands.test.js` (new). Plus whatever exclusion list scout Q1 names. If that list is a fourth file, it splits into S2b.
- Change: the lint table in (c) exactly; `CERTIFIER_NAMES` and `CONGLOMERATE_OWNED` exported constants; `vetted_brands` added to `PICK_FORBIDDEN_FIELDS` (`:831-837`). The corpus test:
  - every KB entry passes `lintVettedBrands`;
  - every source URL is found in `docs/sources/brands/*.md`;
  - no brand name appears in another entry's copy fields;
  - `contradictions()` ignores `vetted_brands`.
- **Done means:**
  - [test] one failing fixture per code in the table, each yielding exactly that code;
  - [test] a 3-brand fixture with "No antibiotics, raised on pasture." passes;
  - [test] a why with "than other brands" yields VB_NEGATIVE;
  - [test] a why naming "Tyson" yields VB_OTHER_NAME or VB_OWNER_BLOCKED;
  - [test] a pick with `vetted_brands` fails `lintPick`;
  - the suite is 0 fail.
- **Out of scope:** writing brands into the KB.
- **OK rough edges:** VB_RUNG is a token-overlap screen. The critic and Devon judge real fit.
- **Ship bar:** any lint code without a failing fixture; existing KB entries newly failing.
- **Route:** dv T1 (fallback forge@sonnet [T1]). Every rule is pinned by the table.
- **Parallel-safe:** no (server suite). It may run alongside I1 (different repo).
- **Dial:** P1.
- **Independent check:** the per-code fixtures; run the lint over the current KB (expect 0 hits, since no entry has the key yet).
- ANCHORs: `counterCardLint.js:1630-1635` (lintPickSteps head), `:831-837` (PICK_FORBIDDEN_FIELDS), `:381-386` (nameables), `server/scripts/lookfor/addCard.mjs:78`.

---

## Pilot content [T2]

### S3. Author `vetted_brands` on the four pilot cards
- Owns: `/Users/m1/kristy/server/kristy_perimeter_kb.json` (entries chicken, beef_grassfed_vs_grainfed, egg_labels, berries_picking only). Acceptance test `server/test/acceptance/vb-pilot.test.js` comes from the spec.
- Change: add the CLEARED rows from `docs/sources/brands/pilot-verified.md` after D1-D4 are applied. Anchors go first. Whys use the card's plain voice (short sentences, common words, the rung's own words). Edit by JSON round-trip, the same route as `835d5ba`: round-trip the KB exactly first, then patch.
- **Done means (the pilot acceptance checks, (e)):**
  - [test] C1: each of the 4 entries has 3-5 brands (or `[]` per D3), and `lintVettedBrands` returns [].
  - [test] C2: every source URL and the quoted fit phrase are found verbatim in `docs/sources/brands/`.
  - [test] C3: chicken[0].name is "Pasturebird" and beef[0].name is "Force of Nature" (unless D1 drops them).
  - [test] C4: no name or owner matches `CONGLOMERATE_OWNED`.
  - [test] C5: `projectEntry` for each of the 4 carries `vetted_brands` deep-equal to the KB.
  - [test] C6: every other KB entry is byte-identical to HEAD (diff limited to 4 `vetted_brands` keys).
  - twoLineCheck stays 244/0. The suite is 0 fail.
  - The commit message says "Not migrated."
  - Devon reads the 4 cards' brand rows in the report before any migration.
- **Out of scope:** any other field on these cards; migration.
- **OK rough edges:** whys are draft voice; Devon tunes wording.
- **Ship bar:** a brand without an archived source; a why claiming something not in its archive file; a negative or comparative line; a 1-2 brand list.
- **Route:** dv T2 (fallback forge@opus [T2]). Voice and claim-lock judgment on copy. Critic: Codex `dv ask --role critic`, plus critic@opus on claim tracing (claim lock = law).
- **Parallel-safe:** no. Depends on R1, S1 and S2.
- **Dial:** P1.
- **Independent check:** C2 (archive grep) and C6 (no collateral edits).

---

## iOS [T1 then ui]

### I1. Decode and cache `vetted_brands`
- Owns: `/Users/m1/kristy-ios/Kristy/Networking/CounterModels.swift`, `/Users/m1/kristy-ios/Kristy/Core/CounterSummaryCache.swift`, `/Users/m1/kristy-ios/Tools/checks/summary_cache_fixtures.swift`.
- Change:
  - `struct VettedBrand: Codable, Hashable { let name: String; let why: String }`. Source and owner are ignored by the decoder.
  - `CounterCard.vettedBrands: [VettedBrand]?` with key `vetted_brands`. The model drops blank names.
  - `CachedCardSummary`: add the field, its CodingKey, `allowedWireKeys += "vetted_brands"`, init from card, `encodeIfPresent`.
  - Fixture: a card with 3 brands survives write, cold read and rehydrate.
  - FamilyCard (`:212-232`) is untouched.
- **Done means:**
  - Given JSON with `vetted_brands`, when it is decoded, then 3 brands come back in order.
  - Given JSON without the key, then the value is nil and decoding does not fail.
  - The summary cache fixture prints all checks passing, including "rehydration restores vetted_brands".
  - `bash Tools/checks/runners_compile.sh` passes.
- **Out of scope:** rendering.
- **Ship bar:** a cold launch drops brands (cache path); decode fails on old payloads.
- **Route:** dv T1 (fallback forge@sonnet [T1]). Mirror of `pickStepsWire`.
- **Parallel-safe:** yes, alongside S2 (other repo, other checks).
- **Dial:** P1.
- **Independent check:** the summary cache fixture's rehydration check.
- ANCHORs: `CounterModels.swift:130-141, :167`; `CounterSummaryCache.swift:95, :114, :128, :158, :186`; `summary_cache_fixtures.swift:46, :196-198`.

### I2. Render "Kristy approved" above "What to look for" [ui: true]
- Owns: `/Users/m1/kristy-ios/Kristy/Surfaces/Counter/CounterCardView.swift`, `/Users/m1/kristy-ios/Kristy/Surfaces/Shop/ShopDeckPageView.swift`, `/Users/m1/kristy-ios/KristyTests/ShopDeckItemPageTests.swift`.
- Change:
  - Counter card `reading` (`:414-420`): directly before `subhead("What to look for")`, add `subhead("Kristy approved")` and one row per brand (name, then why underneath). `hasReading` (`:409-412`) counts `vettedBrands`.
  - Shop deck `itemDeck` (`:80-91`): insert `DeckBlock(label: "Kristy approved", rows: brands.map { DeckRow(mark: <per scout Q5>, lead: name, sub: why) })` before the look block, so `itemLines` sweeps it.
  - Unit test: block order is brands then look, and it is absent when nil or empty.
- **Design direction:**
  - Palette: subhead `Palette.ink` (same as "What to look for"); brand name `Palette.ink`; why `Palette.inkBody`; ground and card unchanged (Oat `#E9E2D0`, card `#FAF7EF`). No gold (one-gold rule), no ochre checkmarks on brand rows (ochre stays the look-for mark).
  - Type: subhead `KristyType.ui(.label).weight(.medium)` via the existing `subhead()`; name `KristyType.ui(.body).weight(.semibold)`; why `KristyType.ui(.body)`. No Fraunces.
  - Layout stance: a plain stacked list in the reading column, one brand per row, name over why, existing `Space` rhythm. On the shop deck it is the same block grammar as "What to look for".
  - Reference: the "What to look for" group in `CounterCardView.swift:417-420` and the deck look block.
  - Anti-slop: no logos, no seal or stamp (the seal is earned, rule #4), no badges or pills, no star ratings, no carousel, no card-in-card "sponsored" boxes, no links or chevrons, no "Shop now".
  - Image source: none. Text only; no visual asset is produced.
- **Done means:**
  - Given the chicken card from a local server with S3 data, when the counter card's Why opens, then "Kristy approved" with 3-5 names sits immediately above "What to look for". On the shop item page, the brands block is the first block.
  - Given a card with no brands, both surfaces look exactly as today.
  - ShopDeckItemPageTests pass. One simulator screenshot per surface is attached for the critic (one simulator, others shut down; no full UI suite run, because of the 20/hour attach budget).
- **Out of scope:** at-rest placement outside Why (Devon's eyes after he sees it); TestFlight.
- **OK rough edges:** spacing within one `Space` step.
- **Ship bar:** brands render below look-for or on cards without data; Dynamic Type at accessibility3 clips names.
- **Route:** forge@opus [ui]. Codex critic (`dv ask --role critic`) with the rendered screenshots; fallback Astra high, then critic@opus.
- **Parallel-safe:** no. Depends on I1.
- **Dial:** P1.
- **Independent check:** the screenshots plus the `itemLines` sweep containing the brand names.
- **Dispatch prompt:**
````
agent: forge  model: opus  [ui]
ANCHOR /Users/m1/kristy-ios/Kristy/Surfaces/Counter/CounterCardView.swift:416
```
        if let why = shown.why, !why.isEmpty { prose(why) }
        if let lookFor = shown.lookFor, !lookFor.isEmpty {
            subhead("What to look for")
            CounterChecklist(items: lookFor, mark: "checkmark", markColor: Palette.ochre)
```
ANCHOR /Users/m1/kristy-ios/Kristy/Surfaces/Shop/ShopDeckPageView.swift:89
```
        var blocks: [DeckBlock] = []
        if !lookRows.isEmpty { blocks.append(DeckBlock(label: lookLabel, rows: lookRows)) }
        if !watch.isEmpty { blocks.append(DeckBlock(label: avoidLabel, rows: watch.map { DeckRow(mark: .no, lead: $0) })) }
```
Change: old = reading goes straight from why to "What to look for"; itemDeck's first block is lookLabel.
new = when card.vettedBrands is non-empty: a "Kristy approved" subhead and name/why rows before "What to look for"; hasReading includes vettedBrands; itemDeck prepends DeckBlock(label: "Kristy approved", ...) using the DeckRow mark scout Q5 names. Design direction: plan I2, verbatim.
Verify: `bash /Users/m1/kristy-ios/Tools/checks/runners_compile.sh` passes; ShopDeckItemPageTests pass (unit only, not the UI suite); one screenshot per surface of the chicken card (Why open; shop item page) saved under /Users/m1/kristy-ios/.pipeline/runs/vb-i2/.
Report ≤30 lines. Report READY or NOT READY.
````

---

## Ship steps (admin, after Devon approves the pilot rows)

1. Apply `supabase/counter_cards_vetted_brands.sql` by the route scout Q3 names. If that route is dashboard-only, it is Devon's action, and the admin says so in one line. Prove it with a real select of `vetted_brands`, never `head:true`.
2. `node server/scripts/migrateCounterCards.js` dry-run, then live, from `server/`. Read back the 4 rows. Report migrated or not migrated, and pushed or not.
3. Push `main` only when the pilot is meant to go live. The field is additive: older iOS builds ignore the key.
4. TestFlight via `bash ~/kristy-ios/Tools/testflight.sh` when Devon wants the build.
5. Library: after green, `lib.mjs add` is not applicable (Kristy-specific copy and field).

## What broken looks like

- Brands show on a pick or family entry, or on a card with no data. Or they show below "What to look for".
- A cold launch shows the brands, and they vanish after a relaunch (cache not encoding).
- The migration logs success, but rows lack brands (the column is missing; the PGRST204 is swallowed; schemaContract should have caught it).
- A brand's source URL is not in `docs/sources/brands/`, or its why names a standard the card does not rank.
- A why that reads as a comparison ("cleaner than ...") ships.
- CLAUDE.md is over 21000 chars, or the old "unnamed" text survives beside the new.

## Risks

1. Anchor ownership conflicts with the bar (for example, if a fetched page shows Pasturebird owned by a large company). Early check: R1 screens the anchors first and reports before any S3 spec. This feeds D1.
2. Existing brand-sweep tests (27 files match /brand/i) fail on real names. Early check: scout Q1 before S2 is specced.
3. A thin pool for fruit: the shortlist cleared one frozen-berry brand. Early check: R1's CLEARED count for berries_picking. This feeds D3 and D4.

## Env

- Node with the server suite (`cd server && npm test`).
- `server/.env` Supabase credentials, for the admin migrate only.
- exa and Firecrawl web fetch for R1 (`.gov` returns 403 from this Mac).
- Xcode, XcodeBuildMCP and exactly one booted simulator for I1 and I2 (8 GB box).
- No third-party API is added. Supabase jsonb is the existing column pattern (`counter_cards_ktight.sql`), so there is nothing to resolve in docs.

## Open decisions for Devon

- **D1. Anchors vs the ownership bar.** If R1's fetched pages show an anchor (Pasturebird, Force of Nature, Safe Catch) owned by a large company or PE fund, does it stay on your word or go? Default: it stays, with the ownership recorded, until you say otherwise.
- **D2. Availability.** Must every brand be buyable anywhere in the US (national retail or ships nationwide), or may pickup-only regional farms count? Default: nationwide only. Several shortlist chicken and egg picks are regional pickup.
- **D3. Fewer than 3 clear.** Show the 1-2 that cleared, or show none until 3 do? Default: none (lint allows 0 or 3-5).
- **D4. Pilot fruit card.** Use `berries_picking` now (brands move to "fruit, skin eaten" at the produce fold), or build the produce fold first? Default: berries_picking.

Defaulted, not asked:
- free;
- brand rows are text only, with no links or logos;
- publicly traded brands (for example Vital Farms) fail "small";
- Cornucopia scorecards are citable as a brand's positive source;
- models never name brands.

## Tried and rejected

- Brands inside look_for or pick_steps text. Rejected: it mixes rungs with names, breaks the two-line and rung pins, and two names fire CONTRADICTION_EXCLUSIVITY.
- A separate brands table joined by slug. Rejected: it needs a new table, RLS and a route. A card field travels with the migration and the KB fallback for free.
- Letting `counterGenerate` or compose name brands. Rejected: the claim lock, and forges have invented URLs before. Brands come only from archived research.
- Making it a paid field. Rejected: it contradicts PRICING-MODEL §0 and §4 (the Counter is free in full).
- An exact `rung` string reference per brand. Rejected: cards are reworded weekly (`835d5ba`), so every reword would break it. A token-overlap lint plus critic and Devon review instead.
- Waiting for the ~55-card compression. Rejected: the map is unreviewed. Brands key by slug and move with any fold through the existing RETIRED and alias process.
- Linting in `lintCard` (the card shape). Rejected: owner and source checks need the entry, so it follows the `lintPickSteps` pattern.
