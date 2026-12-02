# vb-p1 — Rewrite the unnamed-brands stance in place (vetted brands lock, 2026-12-02)

```json
{
  "id": "vb-p1",
  "tier": "T1",
  "ui": false,
  "owns": ["CLAUDE.md", "docs/DECISIONS.md", "docs/CLEAN-PICK-PLAN.md"],
  "read_full": ["CLAUDE.md", "docs/DECISIONS.md", "server/scripts/claudeMdSplitCheck.js"],
  "verify": "cd /Users/m1/kristy && node --test server/test/acceptance/vb-p1.test.js && node server/scripts/claudeMdSplitCheck.js HEAD",
  "stay_green": []
}
```

Repo `/Users/m1/kristy`, branch `main`. Devon locked the vetted-brands concept 2026-12-02. The brand bar: small brands whose owner is mission-driven. Being acquired is fine. Conglomerates (PepsiCo-class), PE roll-ups and meatpackers are out. Anchors Pasturebird (Perdue-owned, stays), Force of Nature (stays) and Safe Catch stay on Devon's word. Non-negotiable #9 (no negative claims about named brands) stays exactly as it is. Prose only: no code, no card content. No commits.

## Change
Live files describe what is true now (global "current truth only" rule): replace the old text in place. Never write "previously", "formerly", "as of", and never leave old and new side by side.

- CLAUDE.md, the line starting `**Stance, locked 2026-10-20:**`: replace the substring `small over big, unnamed;` with `small brands, mission-driven owner, named via `vetted_brands` (acquired fine; conglomerates, PE roll-ups, meatpackers out);`. Nothing else on that line changes.
- CLAUDE.md, the Money bullet that starts `- Today server:` (one long line, ends `stripped pre-wire `summarize()`/`forViewer()`.`): replace the whole line with exactly `- Today server: whole card free (`paidBoundary.test.js`).`
- CLAUDE.md, section `### The counter`: insert one new bullet on its own line directly above the line that starts ``- `counter_gaps`/`gapFeed`:``, exactly: ``- `vetted_brands`: 3-5, free, positives only, fits a rung, archived source; `lintVettedBrands`.``
- docs/DECISIONS.md, line starting `**Stance, locked 2026-10-20:**` (under `## The stance`): the same substring replacement as in CLAUDE.md. Heading `## The stance — locked 2026-10-20, never revisited` becomes `## The stance — locked 2026-10-20; brands 2026-12-02`.
- docs/DECISIONS.md, item 5 (`5. **Small over big.**` through the line ending `(non-negotiable #9).`): rewrite to: `5. **Small over big.** Small and local growers, farmers markets and small producers over national labels. Brands are named only in `vetted_brands`: 3-5 per card, small, owner mission-driven (being acquired is fine; conglomerates such as PepsiCo, PE roll-ups and meatpackers are out), each one fitting a rung the card states, each claim from a fetched source, positives only (#9). Anchors stay on Devon's word: Pasturebird (Perdue-owned), Force of Nature, Safe Catch.` Keep the file's 3-space continuation indent and about 100-column wrapping.
- docs/DECISIONS.md, item 8 ("Guardrails that stay"): the sentence `No brand names, no prices, no first person.` becomes `No negative brand claims, no prices, no first person.`
- docs/DECISIONS.md: append at the very end of the file one blank line and then exactly one line: `2026-12-02: brands unnamed -> 3-5 vetted brands per card (small, mission-driven owner; conglomerates, PE roll-ups, meatpackers out), Devon locked the vetted-brands concept.`
- docs/CLEAN-PICK-PLAN.md table row `| 5. Small over big, unnamed | Small growers | — |`: `Small over big, unnamed` becomes `Small over big, brands named only in vetted_brands`.
- docs/CLEAN-PICK-PLAN.md line `**Small growers, generically, never a brand.**` (and its bullet block through the "furthest the app goes" bullet): rewrite in place so it says: cards stress small and local growers and small producers over national labels; brands appear only in the `vetted_brands` list (small, mission-driven owner, positives only); no line says any named brand is worse (#9, still true); no line calls any food "poison". Delete the Driscoll example and the "No card names Driscoll's or any other brand" bullet. Keep the bullets starting `The reason a small grower ranks higher` and `C10 still holds` unchanged.
- docs/CLEAN-PICK-PLAN.md: the bullet `Cornucopia's brand scorecards are never cited: they rank named brands (#9). Only its criteria and practice reports are.` becomes `Cornucopia's brand scorecards may be cited as the positive source for a vetted brand, never to rank a brand down (#9). Its criteria and practice reports stay citable.`
- docs/CLEAN-PICK-PLAN.md: the "Direction 6 fails" bullet `A Cornucopia brand scorecard is cited.` becomes `A Cornucopia brand scorecard is cited to rank a brand down.`
- docs/CLEAN-PICK-PLAN.md `| S16 |` row: the phrase `Its criteria only, never its brand scorecards (#9)` becomes `Its criteria, and its brand scorecards only as the positive source for a vetted brand (#9)`.
- Leave every other line alone, including all other hits of the grep in Gotchas (executed piece criteria about copy fields stay true: copy fields other than `vetted_brands` name no brand) and the #9 lines in both CLAUDE.md and DECISIONS.md.

## Criteria
- C1 [test] Given CLAUDE.md after the edit, When its characters are counted (code points, as `wc -m` does), Then the count is at most 21000.
- C2 [test] Given CLAUDE.md, Then the stance line contains `named via `vetted_brands``, `mission-driven owner`, `acquired fine`, `PE roll-ups` and `meatpackers`, and the file has no `unnamed`.
- C3 [test] Given CLAUDE.md, Then the `- Today server:` line is exactly the new one-sentence line, no `paid `why`` text survives, and the `vetted_brands` Counter bullet sits immediately above the `counter_gaps` bullet.
- C4 [test] Given docs/DECISIONS.md, Then it has no `unnamed`, no `No brand is ever named`, item 5 states the rule (`vetted_brands`, `mission-driven`, `PepsiCo`, `Pasturebird`), item 9 `**No negative claims about named brands.**` is byte-identical, and exactly one line matches `^2026-12-02: brands unnamed -> `.
- C5 [test] Given docs/CLEAN-PICK-PLAN.md, Then it has no `Small over big, unnamed`, no `never a brand`, no `Driscoll`, and no line saying scorecards are `never cited`.
- C6 [test] Given all three files, Then none contains `previously`, `formerly` or `as of 2026-12` next to the new text (no stale timeline).
- C7 Given the edit, When `node server/scripts/claudeMdSplitCheck.js HEAD` runs, Then it reports 0 MISSING.

## Contract
```json
{
  "criteria": [
    {"id": "C1", "impl": ["CLAUDE.md"], "tests": ["server/test/acceptance/vb-p1.test.js"], "dependents": []},
    {"id": "C2", "impl": ["CLAUDE.md"], "tests": ["server/test/acceptance/vb-p1.test.js"], "dependents": []},
    {"id": "C3", "impl": ["CLAUDE.md"], "tests": ["server/test/acceptance/vb-p1.test.js"], "dependents": []},
    {"id": "C4", "impl": ["docs/DECISIONS.md"], "tests": ["server/test/acceptance/vb-p1.test.js"], "dependents": []},
    {"id": "C5", "impl": ["docs/CLEAN-PICK-PLAN.md"], "tests": ["server/test/acceptance/vb-p1.test.js"], "dependents": []},
    {"id": "C6", "impl": ["CLAUDE.md", "docs/DECISIONS.md", "docs/CLEAN-PICK-PLAN.md"], "tests": ["server/test/acceptance/vb-p1.test.js"], "dependents": []},
    {"id": "C7", "impl": ["CLAUDE.md"], "tests": ["server/scripts/claudeMdSplitCheck.js"], "dependents": []}
  ],
  "env": {"executables": ["node"], "browsers": [], "temp": "none, the test only reads repo files", "network": false}
}
```

Env: node 22 (`server/package.json` engines), cwd `/Users/m1/kristy`, no network, nothing written outside the three owned files.

## Acceptance server/test/acceptance/vb-p1.test.js
```js
// vb-p1 acceptance: the unnamed-brands stance is replaced in place (C1-C6).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../../..');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const claude = read('CLAUDE.md');
const decisions = read('docs/DECISIONS.md');
const plan = read('docs/CLEAN-PICK-PLAN.md');
const lineStarting = (text, prefix) => text.split('\n').find((l) => l.startsWith(prefix));

test('C1 CLAUDE.md is at most 21000 characters', () => {
  assert.ok([...claude].length <= 21000, `CLAUDE.md is ${[...claude].length} characters`);
});

test('C2 stance line carries the new bar and no "unnamed"', () => {
  const l = lineStarting(claude, '**Stance, locked 2026-10-20:**');
  assert.ok(l, 'stance line must exist');
  for (const s of ['named via `vetted_brands`', 'mission-driven owner', 'acquired fine', 'PE roll-ups', 'meatpackers']) {
    assert.ok(l.includes(s), `stance line must contain: ${s}`);
  }
  assert.ok(!/unnamed/i.test(claude), 'CLAUDE.md must not contain "unnamed"');
});

test('C3 Money line rewritten and the vetted_brands bullet sits above counter_gaps', () => {
  assert.equal(lineStarting(claude, '- Today server:'), '- Today server: whole card free (`paidBoundary.test.js`).');
  assert.ok(!claude.includes('paid `why`'), 'stale paid-depth text must be gone');
  const lines = claude.split('\n');
  const i = lines.findIndex((l) => l.startsWith('- `counter_gaps`/`gapFeed`'));
  assert.ok(i > 0, 'counter_gaps bullet must exist');
  assert.equal(lines[i - 1], '- `vetted_brands`: 3-5, free, positives only, fits a rung, archived source; `lintVettedBrands`.');
});

test('C4 DECISIONS.md states the rule once, keeps #9, has one history line', () => {
  assert.ok(!/unnamed/i.test(decisions), 'no "unnamed"');
  assert.ok(!decisions.includes('No brand is ever named'), 'old #5 sentence must be gone');
  const five = decisions.slice(decisions.indexOf('5. **Small over big.**'), decisions.indexOf('6. **How Kristy guides'));
  assert.ok(five.length > 40, 'item 5 must be found');
  for (const s of ['vetted_brands', 'mission-driven', 'PepsiCo', 'Pasturebird']) assert.ok(five.includes(s), `item 5 must contain ${s}`);
  assert.ok(decisions.includes('9. **No negative claims about named brands.** Teach the label truth instead.'), '#9 must be unchanged');
  const hist = decisions.split('\n').filter((l) => /^2026-12-02: brands unnamed -> /.test(l));
  assert.equal(hist.length, 1, 'exactly one dated history line');
});

test('C5 CLEAN-PICK-PLAN.md carries no unnamed-brand rule', () => {
  assert.ok(!/Small over big, unnamed/.test(plan));
  assert.ok(!/never a brand/i.test(plan));
  assert.ok(!/Driscoll/.test(plan));
  assert.ok(!/scorecards are never cited/.test(plan));
});

test('C6 no stale-timeline wording was introduced', () => {
  for (const [name, t] of [['CLAUDE.md', claude], ['DECISIONS.md', decisions], ['CLEAN-PICK-PLAN.md', plan]]) {
    assert.ok(!/\b(previously|formerly)\b[^\n]{0,80}\b(unnamed|brand)/i.test(t), `${name}: no "previously/formerly ... brand"`);
  }
});
```

## Builder context
Example: docs/DECISIONS.md
Files:
- CLAUDE.md — the 21,000-character budget file; edit with exact substring replacements, then count with `wc -m CLAUDE.md`.
- docs/DECISIONS.md — the account file; item 5 sits at about lines 47-48, item 8 at about line 61, the stance line at line 13, #9 near the end (do not touch).
- server/scripts/claudeMdSplitCheck.js — the verify tool; bold directives in CLAUDE.md must stay verbatim in the corpus (this edit touches no bold text).
Contracts: none (prose).
Gotchas:
- Convention: item 8 of docs/DECISIONS.md carries its own rule text with no history; item 5 and CLAUDE.md line 74 are the texts being replaced.
- Budget: CLAUDE.md is 20,998 chars before the edit; with the exact strings above it lands at about 20,997. Any extra word may push it over 21,000. Use the strings verbatim; do not add a sentence, and measure with `wc -m`, never `wc -c` (the file has multibyte characters).
- Do not touch CLAUDE.md non-negotiable #9 line or `:148` ("generic offers never typed brands"): both are still true (list offers are out of scope for vetted brands).
- Grep for survivors: `grep -rniE "unnamed|never (a )?(named? )?brand|no brand (is ever )?name|brand-free" CLAUDE.md docs/DECISIONS.md docs/CLEAN-PICK-PLAN.md`. The only hits left may be the executed-piece criteria lines in CLEAN-PICK-PLAN.md that say copy fields name no brand (still true), and #9. Report each remaining hit with its line.
- The test file uses `[...claude].length` (code points), the same measure as `wc -m` under a UTF-8 locale; if the two differ by one at the boundary, trust `wc -m` and keep a margin of at least 2.
- The new stance line text contains backticks inside an inline-code style line; keep them exactly.

## ANCHOR CLAUDE.md:74
```
**Stance, locked 2026-10-20:** nature first, closest to source; organic a floor; per-item ladder + avoid list; small over big, unnamed; holistic sources judge, government = raw fact; “look for”.
Accounts: `docs/DECISIONS.md`, “What Kristy is”/“The stance”.
```

## ANCHOR CLAUDE.md:161
```
- No partial list ever; counter no ask anywhere; `evaluatePremium` zero change; ask reconciliation `POST /trips/import`: **max and cap at 2 — `max(server, min(2, max(device, server)))`, never subtract, never re-arm.**
- Nobody buys today: `canPurchase` = `identity == .member`, all guests, no SIWA token exchange; RevenueCat built (2026-08-15), never rebuild.
- Today server: free summary (eyebrow/headline/do line/cart pick/tier sentence), scans/unlimited ask/browse/list; paid `why`/`look_for`/`watch_out`/`detail`/`kristy_take`/`labels_decoded`/`sources`, stripped pre-wire `summarize()`/`forViewer()`.
```

## ANCHOR CLAUDE.md:135
```
- `counter_gaps`/`gapFeed`: `/perimeter/ask` always, chat/guest only `looksLikeCounterQuestion`; no PERSONAL data: scrub emails/long digits, 160-char cap before insert.
```

## ANCHOR docs/DECISIONS.md:13
```
**Stance, locked 2026-10-20:** nature first, closest to source; organic a floor; per-item ladder + avoid list; small over big, unnamed; holistic sources judge, government = raw fact; “look for”.
```

## ANCHOR docs/DECISIONS.md:47
```
5. **Small over big.** Small and local growers, farmers markets and small producers over national
   brands, always generically. No brand is ever named, good or bad (non-negotiable #9).
6. **How Kristy guides in the store.** The list comes first; shop mode walks it section by section.
```

## ANCHOR docs/DECISIONS.md:61
```
   does to the body (#3). Every point traces to a source (#2). No brand names, no prices, no first person.
```

## ANCHOR docs/CLEAN-PICK-PLAN.md:65
```
| 5. Small over big, unnamed | Small growers | — |
```

## ANCHOR docs/CLEAN-PICK-PLAN.md:150
```
**Small growers, generically, never a brand.**
- Cards stress small and local growers, farmers markets and small producers over national labels.
- **Non-negotiable #9 is the line.** The app never names a brand, and no line says a named brand is worse.
```

## ANCHOR docs/CLEAN-PICK-PLAN.md:97
```
  - Cornucopia's brand scorecards are never cited: they rank named brands (#9). Only its criteria and practice reports are.
```

## ANCHOR docs/CLEAN-PICK-PLAN.md:911
```
  - A Cornucopia brand scorecard is cited.
```
