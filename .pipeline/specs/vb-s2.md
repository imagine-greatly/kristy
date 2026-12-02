# vb-s2 — lintVettedBrands and lintVettedBrandsNote

```json
{
  "id": "vb-s2",
  "tier": "T1",
  "ui": false,
  "owns": ["server/lib/counterCardLint.js", "server/scripts/lookfor/addCard.mjs"],
  "read_full": ["server/lib/counterCardLint.js", "server/lib/counterCards.js", "server/scripts/lookfor/addCard.mjs", "server/lib/testGuards.js", "server/kristy_perimeter_kb.json", "server/lib/counterCardLint.test.js", "server/lib/perimeter.js", "server/lib/doLines.json", "server/lib/sectionRules.json", "server/lib/dialRules.js", "server/scripts/mergeFamilyBuild.js"],
  "verify": "cd /Users/m1/kristy && node --test server/test/acceptance/vb-2.test.js server/lib/counterCardLint.test.js && cd server && npm test",
  "stay_green": ["server/lib/counterCardLint.test.js"]
}
```

Repo `/Users/m1/kristy`, branch `main`. Depends on vb-s1 being merged (`VETTED_BRANDS_NOTE` exported from `server/lib/counterCards.js`, `vetted_brands` projected). Baseline `npm test`: 3582 pass, 0 fail (2026-12-02, about 35 s) before vb-s1. Brand bar (Devon 2026-12-02): small brands whose owner is mission-driven; being acquired is fine; conglomerates (PepsiCo-class), PE roll-ups and meatpackers are out; anchors Pasturebird (Perdue-owned), Force of Nature and Safe Catch stay on Devon's word, so `Perdue` is NOT blocked. Non-negotiable #9 holds: brand lines are positives only. Add one entry lint, one note lint and the exports; no KB content is written (no entry carries the key yet, so the corpus checks hold trivially today and bite once content lands). Not migrated, no commit.

## Change
- counterCardLint.js → `export const CERTIFIER_NAMES` (frozen array of strings): `Certified Humane`, `American Grassfed Association`, `Animal Welfare Approved`, `Global Animal Partnership`, `Certified Organic`, `USDA Organic`, `Non-GMO Project Verified`, `Regenerative Organic Certified`, `Real Organic Project`, `Marine Stewardship Council`, `Certified Naturally Grown`, `Demeter`, `Marine Stewardship`.
- counterCardLint.js → `export const CONGLOMERATE_OWNED` (frozen array of strings, matched case-insensitively on word boundaries): `PepsiCo`, `Pepsi`, `Tyson`, `JBS`, `Cargill`, `National Beef`, `Smithfield`, `Hormel`, `Nestle`, `Nestlé`, `Danone`, `Lactalis`, `Unilever`, `Kraft Heinz`, `General Mills`, `Kellogg`, `Kellanova`, `Conagra`, `Mars`, `Mondelez`, `Coca-Cola`, `Campbell`, `Bolton`. `Perdue` is NOT in it. (Private-equity roll-ups are screened by research, not by name.)
- counterCardLint.js → `export function lintVettedBrands(entry)`, modelled on `lintPickSteps`: returns `[]` when the key is absent, `null`, or `[]`. Otherwise findings `{code, detail}`, ONE finding per (code, item) at most:
  - `VB_SHAPE`: not an array, or length outside 3-5. On a non-array return immediately with just this finding.
  - `VB_KEYS`: an item is not an object, its keys are not exactly `name, why, source, owner`, or any value is not a string or is empty after trim.
  - `VB_DUP`: a name repeats on one entry (case-insensitive, trimmed).
  - `VB_NAME_LONG`: name longer than 40 characters.
  - `VB_WHY_SHAPE`: why has more than 20 words (use the exported `words`), does not end in `.`, or contains `?` or a newline.
  - `VB_FIRST_PERSON`: why matches the file's `hasFirstPerson`. `VB_EM_DASH`: why contains `—`. `COPY_BRITISH`: `britishSpellings(why)` is non-empty.
  - `VB_PRICE`: why matches `/\$|\bprices?\b|\bcheap|\bcosts?\b|\bafford|\bdeal\b|\bsale\b/i`.
  - `VB_NEGATIVE`: why matches `/\b(than|unlike|other brands?|big brands?|competitors?|worse|inferior|beats?)\b/i`. Absence facts about the brand's own food ("No antibiotics") stay allowed.
  - `VB_OTHER_NAME`: `nameables(why)` returns a name that is neither a substring of the brand's own name (case-insensitive) nor equal to a `CERTIFIER_NAMES` member (case-insensitive).
  - `VB_RUNG`: why shares fewer than 2 distinct content tokens with the entry's `decision`, `pick_steps`, `buying_tips` and `tier_note` joined. Token = lowercase match of `/[a-z]{4,}/g`, minus a stopword set you define (at least: that, with, this, from, have, each, your, more, they, them, also, into, only, over, than, then, when, will, been, were).
  - `VB_SOURCE`: source does not match `/^https:\/\//`.
  - `VB_OWNER_BLOCKED`: name, owner or why matches any `CONGLOMERATE_OWNED` entry (whole word, case-insensitive).
- counterCardLint.js → `export function lintVettedBrandsNote(text = VETTED_BRANDS_NOTE)` (import `VETTED_BRANDS_NOTE` from `./counterCards.js`, which the file already imports from). Findings: `VB_NOTE_SHAPE` (empty, over 30 words, no closing `.`, contains `?` or a newline), `VB_FIRST_PERSON`, `VB_EM_DASH`, `COPY_BRITISH`, `VB_PRICE`, `VB_NEGATIVE` (same patterns as above: the shared line is positive-only), `VB_OWNER_BLOCKED` (no conglomerate named). The shipped constant must return `[]`.
- counterCardLint.js → add `'vetted_brands'` to `PICK_FORBIDDEN_FIELDS` (picks never carry brands).
- addCard.mjs → import `lintVettedBrands`; add `'vetted_brands'` to `OPTIONAL` (else the ALLOWED check rejects the key); add `...lintVettedBrands(e)` to the lint list on the line that spreads `lintPickSteps(e)`.
- `contradictions()` and `REPEATED_CLAIM_FIELDS` are NOT changed: they must keep ignoring `vetted_brands`.

## Criteria
- C1 [test] Given a valid 3-brand fixture, When `lintVettedBrands` runs, Then `[]`; the absent key, `null` and `[]` also give `[]`; owner `Perdue Farms` gives `[]`.
- C2 [test] Given each single-defect fixture (VB_SHAPE two ways and a non-array, VB_KEYS two ways, VB_DUP, VB_NAME_LONG, VB_WHY_SHAPE four ways, VB_FIRST_PERSON, VB_EM_DASH, COPY_BRITISH, VB_PRICE, VB_NEGATIVE, VB_OTHER_NAME, VB_RUNG, VB_SOURCE, VB_OWNER_BLOCKED two ways), Then the lint yields exactly that one code.
- C3 [test] Given the why `No antibiotics, raised on pasture.` in a 3-brand fixture, Then `[]`; Given a why with `than other brands`, Then `VB_NEGATIVE`; Given a why naming `Tyson`, Then `VB_OWNER_BLOCKED`.
- C4 [test] Given `PICK_FORBIDDEN_FIELDS`, Then it has `vetted_brands`; `CERTIFIER_NAMES` has `Certified Humane` and `American Grassfed Association`; `CONGLOMERATE_OWNED` has `PepsiCo`, `Tyson`, `JBS`, `Cargill` and not `Perdue`.
- C5 [test] Given the shipped `VETTED_BRANDS_NOTE`, When `lintVettedBrandsNote()` runs, Then `[]`; Given `Better than other brands.`, Then `VB_NEGATIVE`; Given `We trust these brands.`, Then `VB_FIRST_PERSON`; Given an empty string, Then `VB_NOTE_SHAPE`.
- C6 [test] Given every entry of `kristy_perimeter_kb.json` (at least 200 entries), Then `lintVettedBrands` returns `[]`; every entry that has brands has each `source` URL found verbatim in some `docs/sources/brands/*.md` file; no brand name appears in another entry's `REPEATED_CLAIM_FIELDS` strings; `contradictions()` does not fire on a card with an exclusive headline and `vetted_brands` names.
- C7 [test] Given addCard.mjs source, Then it imports and spreads `lintVettedBrands(e)` and lists `vetted_brands` in `OPTIONAL`.
- C8 Given the whole server suite, When `npm test` runs, Then 0 fail.

## Contract
```json
{
  "criteria": [
    {"id": "C1", "impl": ["server/lib/counterCardLint.js"], "tests": ["server/test/acceptance/vb-2.test.js"], "dependents": []},
    {"id": "C2", "impl": ["server/lib/counterCardLint.js"], "tests": ["server/test/acceptance/vb-2.test.js"], "dependents": []},
    {"id": "C3", "impl": ["server/lib/counterCardLint.js"], "tests": ["server/test/acceptance/vb-2.test.js"], "dependents": []},
    {"id": "C4", "impl": ["server/lib/counterCardLint.js"], "tests": ["server/test/acceptance/vb-2.test.js"], "dependents": ["server/lib/counterCardLint.test.js"]},
    {"id": "C5", "impl": ["server/lib/counterCardLint.js"], "tests": ["server/test/acceptance/vb-2.test.js"], "dependents": []},
    {"id": "C6", "impl": ["server/lib/counterCardLint.js"], "tests": ["server/test/acceptance/vb-2.test.js"], "dependents": []},
    {"id": "C7", "impl": ["server/scripts/lookfor/addCard.mjs"], "tests": ["server/test/acceptance/vb-2.test.js"], "dependents": []},
    {"id": "C8", "impl": ["server/lib/counterCardLint.js"], "tests": ["server/lib/counterCardLint.test.js"], "dependents": []}
  ],
  "env": {"executables": ["node"], "browsers": [], "temp": "none, tests only read repo files", "network": false}
}
```

Env: node 22, cwd `/Users/m1/kristy`, no network.

## Acceptance server/test/acceptance/vb-2.test.js
```js
// vb-s2 acceptance: lintVettedBrands, lintVettedBrandsNote and exports (C1-C7).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { nonEmpty } from '../../lib/testGuards.js';
import {
  lintVettedBrands, lintVettedBrandsNote, CERTIFIER_NAMES, CONGLOMERATE_OWNED, PICK_FORBIDDEN_FIELDS,
  REPEATED_CLAIM_FIELDS, stringsIn, contradictions,
} from '../../lib/counterCardLint.js';
import { VETTED_BRANDS_NOTE } from '../../lib/counterCards.js';
import kb from '../../kristy_perimeter_kb.json' with { type: 'json' };

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../../..');
const W1 = 'Certified Humane pasture-raised chicken, moved to fresh grass daily.';
const mk = (name, why, over = {}) => ({ name, why, source: 'https://example.org/p', owner: 'Family owned.', ...over });
const BASE = [mk('Meadow Ridge Farm', W1), mk('Oak Hollow', 'Pasture-raised hens, with the Certified Humane seal.'), mk('Quiet Creek Farm', 'Raised on pasture and finished on grass, seal on the carton.')];
const entry = (brands) => ({
  id: 'vb_probe',
  decision: 'Buy pasture-raised chicken with a certifier seal.',
  pick_steps: ['Look for a Certified Humane seal and pasture-raised on the label.'],
  buying_tips: ['Pasture-raised means time outdoors on grass.'],
  tier_note: 'Pasture-raised with a seal is the top rung.',
  vetted_brands: brands,
});
const codes = (brands) => lintVettedBrands(entry(brands)).map((f) => f.code);
const withItem = (i, patch) => BASE.map((b, k) => (k === i ? { ...b, ...patch } : b));
const withWhy = (why) => withItem(0, { why });

test('C1 a valid fixture and the empty states pass', () => {
  assert.deepEqual(codes(BASE), []);
  assert.deepEqual(lintVettedBrands({ id: 'x' }), []);
  assert.deepEqual(lintVettedBrands({ id: 'x', vetted_brands: null }), []);
  assert.deepEqual(lintVettedBrands({ id: 'x', vetted_brands: [] }), []);
  assert.deepEqual(codes(withItem(0, { owner: 'Perdue Farms' })), [], 'Perdue is an anchor owner and is not blocked');
});

test('C2 each single defect yields exactly its code', () => {
  const one = (label, brands, code) => assert.deepEqual(codes(brands), [code], label);
  one('two brands', BASE.slice(0, 2), 'VB_SHAPE');
  one('six brands', [...BASE, mk('Four Oaks', W1), mk('Five Oaks', W1), mk('Six Oaks', W1)], 'VB_SHAPE');
  assert.deepEqual(lintVettedBrands(entry('x')).map((f) => f.code), ['VB_SHAPE']);
  one('extra key', withItem(0, { logo: 'x' }), 'VB_KEYS');
  one('blank owner', withItem(0, { owner: '  ' }), 'VB_KEYS');
  one('duplicate name', withItem(1, { name: 'MEADOW RIDGE FARM' }), 'VB_DUP');
  one('long name', withItem(0, { name: 'Quiet Creek Farm '.repeat(3).trim() }), 'VB_NAME_LONG');
  one('why too long', withWhy(`${W1.slice(0, -1)}, ${'grass '.repeat(20).trim()}.`), 'VB_WHY_SHAPE');
  one('why not closed', withWhy('Certified Humane pasture-raised chicken, moved to fresh grass daily'), 'VB_WHY_SHAPE');
  one('why asks', withWhy('Certified Humane pasture-raised chicken, moved to fresh grass daily?'), 'VB_WHY_SHAPE');
  one('why newline', withWhy('Certified Humane pasture-raised chicken.\nMoved to fresh grass daily.'), 'VB_WHY_SHAPE');
  one('first person', withWhy('We moved the flock to fresh grass daily, pasture-raised.'), 'VB_FIRST_PERSON');
  one('em dash', withWhy('Certified Humane pasture-raised chicken — moved to fresh grass daily.'), 'VB_EM_DASH');
  one('british', withWhy('Certified Humane pasture-raised chicken on fresh grass, with a neighbour farm.'), 'COPY_BRITISH');
  one('price', withWhy('Certified Humane pasture-raised chicken at a fair price.'), 'VB_PRICE');
  one('negative', withWhy('Certified Humane pasture-raised chicken, better than other brands.'), 'VB_NEGATIVE');
  one('other name', withWhy('Certified Humane pasture-raised chicken from Blue Ridge Growers.'), 'VB_OTHER_NAME');
  one('no rung', withWhy('Family run, small batches, hand packed.'), 'VB_RUNG');
  one('http source', withItem(0, { source: 'http://example.org/p' }), 'VB_SOURCE');
  one('blocked owner', withItem(0, { owner: 'PepsiCo' }), 'VB_OWNER_BLOCKED');
  one('blocked in why', withWhy('Certified Humane pasture-raised chicken sold by Tyson.'), 'VB_OWNER_BLOCKED');
});

test('C3 positives stay allowed, comparisons and conglomerates fail', () => {
  assert.deepEqual(codes(withWhy('No antibiotics, raised on pasture.')), []);
  assert.ok(codes(withWhy('Raised on pasture, cleaner than other brands.')).includes('VB_NEGATIVE'));
  assert.ok(codes(withWhy('Raised on pasture by Tyson.')).includes('VB_OWNER_BLOCKED'));
});

test('C4 exports and the pick ban', () => {
  assert.ok(PICK_FORBIDDEN_FIELDS.has('vetted_brands'));
  for (const n of ['Certified Humane', 'American Grassfed Association']) assert.ok(CERTIFIER_NAMES.includes(n), n);
  for (const n of ['PepsiCo', 'Tyson', 'JBS', 'Cargill']) assert.ok(CONGLOMERATE_OWNED.includes(n), n);
  assert.ok(!CONGLOMERATE_OWNED.includes('Perdue'));
});

test('C5 the shared note is linted positive-only', () => {
  assert.deepEqual(lintVettedBrandsNote(), []);
  assert.deepEqual(lintVettedBrandsNote(VETTED_BRANDS_NOTE), []);
  assert.ok(lintVettedBrandsNote('Better than other brands.').some((f) => f.code === 'VB_NEGATIVE'));
  assert.ok(lintVettedBrandsNote('We trust these brands.').some((f) => f.code === 'VB_FIRST_PERSON'));
  assert.ok(lintVettedBrandsNote('').some((f) => f.code === 'VB_NOTE_SHAPE'));
});

test('C6 corpus: every KB entry passes and cited sources are archived', () => {
  const entries = nonEmpty(kb.entries, 'KB entries', 200);
  for (const e of entries) assert.deepEqual(lintVettedBrands(e), [], e.id);
  const dir = join(ROOT, 'docs/sources/brands');
  const archive = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => readFileSync(join(dir, f), 'utf8')).join('\n') : '';
  const names = entries.flatMap((e) => (e.vetted_brands || []).map((b) => ({ id: e.id, name: b.name })));
  for (const e of entries) {
    for (const b of e.vetted_brands || []) assert.ok(archive.includes(b.source), `${e.id}: source not archived: ${b.source}`);
    for (const n of names.filter((x) => x.id !== e.id)) {
      const text = REPEATED_CLAIM_FIELDS.flatMap((f) => stringsIn(e[f])).join(' ').toLowerCase();
      assert.ok(!text.includes(n.name.toLowerCase()), `${e.id} names brand ${n.name} of ${n.id}`);
    }
  }
  const card = { headline: 'Pasture-raised is the only claim that counts.', do: 'Buy it.', vetted_brands: BASE };
  assert.deepEqual(contradictions(card), []);
  assert.ok(!REPEATED_CLAIM_FIELDS.includes('vetted_brands'));
});

test('C7 addCard accepts and lints the field', () => {
  const src = readFileSync(join(ROOT, 'server/scripts/lookfor/addCard.mjs'), 'utf8');
  assert.match(src, /lintVettedBrands/);
  assert.match(src, /\.\.\.lintVettedBrands\(e\)/);
  assert.match(src, /const OPTIONAL = \[[^\]]*'vetted_brands'/);
});
```

## Builder context
Example: server/lib/counterCardLint.js
Files:
- server/lib/counterCardLint.js — `lintPickSteps` (about line 1630) is the pattern; `nameables` (381), `hasFirstPerson` (871), `britishSpellings` (207), `words` (19) and `PICK_FORBIDDEN_FIELDS` (831) are reused in place.
- server/lib/counterCards.js — exports `VETTED_BRANDS_NOTE` after vb-s1; `counterCardLint.js` already imports from it.
- server/scripts/lookfor/addCard.mjs — import line 7, `OPTIONAL` line 11, lint spread line 78.
- server/lib/testGuards.js — `nonEmpty`, used by the acceptance corpus check.
- server/lib/counterCardLint.test.js — existing lint tests (pick-forbidden loop at about line 537); must stay green.
- server/lib/perimeter.js — transitively imported by counterCardLint.js; read only, never edited.
- server/lib/doLines.json — transitively imported by counterCardLint.js; read only, never edited.
- server/lib/sectionRules.json — transitively imported by counterCardLint.js; read only, never edited.
- server/lib/dialRules.js — transitively imported by counterCardLint.js; read only, never edited.
- server/scripts/mergeFamilyBuild.js — transitively imported by counterCardLint.js; read only, never edited.
- server/kristy_perimeter_kb.json — read only; no entry has `vetted_brands` yet.
Contracts: `lintVettedBrands(entry: object): Array<{code: string, detail: string}>`; `lintVettedBrandsNote(text?: string): Array<{code, detail}>`; `CERTIFIER_NAMES: readonly string[]`; `CONGLOMERATE_OWNED: readonly string[]`.
Gotchas:
- Exactly one code per defect fixture: do not let one defect trip a second code (for example, a non-array must return just `VB_SHAPE`; a blank owner must not also run the blocked-owner check on an empty string).
- `nameables` only sees capitalized multi-word phrases and curly quotes, so single words such as `Tyson` are caught by `VB_OWNER_BLOCKED`, not `VB_OTHER_NAME`.
- `hasFirstPerson` is a module-private const in `counterCardLint.js`; reuse it, do not copy it. It must not flag `you` (the shared note uses it).
- `VB_NEGATIVE` must not flag `not` or absence facts ("No antibiotics"); the shared note says "not the only list" and must pass.
- Do not add `vetted_brands` to `contradictions()` or `REPEATED_CLAIM_FIELDS`: two brand names would fire `CONTRADICTION_EXCLUSIVITY` on exclusive-verdict cards.
- Brand-sweep tests elsewhere (files matching /brand/i) are not touched here; no entry carries the key yet. The content piece (S3) checks them before writing brands.
- Suite runtime about 35 s.

## ANCHOR server/lib/counterCardLint.js:1629
```
/** Lint the KTIGHT fields of one question entry. Empty is the passing state. */
export function lintPickSteps(entry) {
  const out = [];
  const e = entry || {};
  const hasSteps = 'pick_steps' in e;
```

## ANCHOR server/lib/counterCardLint.js:831
```
export const PICK_FORBIDDEN_FIELDS = new Set([
  'family', 'delta',
  'asked_as', 'headline', 'why', 'tier_note', 'look_for', 'watch_out', 'detail',
  'kristy_take', 'labels_decoded', 'cart_pick', 'short_answer', 'buying_tips', 'question',
  'evidence_tier', 'instead', 'card_why', 'eyebrow_short', 'pick_steps', 'science',
  ...DEPTH_FIELDS.filter((f) => f !== 'sources'),
]);
```

## ANCHOR server/scripts/lookfor/addCard.mjs:7
```
import { lintCard, lintPickSteps, lintLookforScope, lintTierNoteVsLookFor, words, MAX_ALIAS_WORDS } from '../../lib/counterCardLint.js';
```

## ANCHOR server/scripts/lookfor/addCard.mjs:11
```
const OPTIONAL = ['instead', 'cart_pick', 'watch_out', 'family', 'delta', 'eyebrow_short', 'card_why', 'deck'];
```

## ANCHOR server/scripts/lookfor/addCard.mjs:78
```
    for (const v of [...lintCard(card), ...lintPickSteps(e), ...lintLookforScope(e), ...lintTierNoteVsLookFor(card)]) err(`lint ${v.code}: ${v.detail ?? v.text ?? ''}`);
```

