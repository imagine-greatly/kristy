# vb-s1 — `vetted_brands` column, projection, passthrough and the shared note constant

```json
{
  "id": "vb-s1",
  "tier": "T1",
  "ui": false,
  "owns": ["supabase/counter_cards_vetted_brands.sql", "server/lib/counterCards.js", "server/lib/schemaContract.test.js"],
  "read_full": ["server/lib/counterCards.js", "server/lib/schemaContract.test.js", "server/lib/ktightPassthrough.test.js", "supabase/counter_cards_ktight.sql", "server/lib/perimeter.js"],
  "verify": "cd /Users/m1/kristy && node --test server/test/acceptance/vb-1.test.js server/lib/schemaContract.test.js server/lib/ktightPassthrough.test.js && cd server && npm test",
  "stay_green": ["server/lib/schemaContract.test.js", "server/lib/ktightPassthrough.test.js"]
}
```

Repo `/Users/m1/kristy`, branch `main`. Baseline `cd server && npm test`: 3582 pass, 0 fail (measured 2026-12-02, about 35 s). Vetted brands (Devon locked 2026-12-02): a KB question entry may carry `vetted_brands`, an array of `{name, why, source, owner}`. It is projected verbatim onto the card, stored in a new jsonb column, and served FREE (the Counter is free in full; `vetted_brands` is not a `DEPTH_FIELDS` member). Besides the brands, every card shows one SHARED judgment line (examples, not the only list; a trusted local brand counts if it meets the same rungs). That line is ONE exported constant `VETTED_BRANDS_NOTE`, not a per-card field and not a column. The iOS client carries its own copy of the same string (piece vb-i1). No lint, no KB content, no iOS here. Not migrated, no commit.

## Change
- supabase/counter_cards_vetted_brands.sql (new) → `alter table counter_cards add column if not exists vetted_brands jsonb not null default '[]'::jsonb;` plus a leading comment block in the style of `counter_cards_ktight.sql`: NOT YET APPLIED, apply before the server that selects it deploys, the field is FREE.
- `projectEntry` (counterCards.js) → add `vetted_brands: Array.isArray(entry.vetted_brands) ? entry.vetted_brands : [],` directly after the `science:` line. No other key moves.
- `contentUnits` → push each brand's `name` and `why` as field `vetted_brands` (two units per brand, in authored order).
- `coverage` → the haystack gains each brand's `name` and `why` (`...(card.vetted_brands || []).flatMap((b) => [b.name, b.why])`), so a card that lost its brands reports unmapped units.
- `CARD_COLUMNS` → the final segment becomes `'essential, essential_rank, family, delta, vetted_brands'`.
- `selectCards` fallback → three attempts, in order. (1) full `CARD_COLUMNS`. (2) if the error message matches `/\bvetted_brands\b/`, retry with `, vetted_brands` removed. (3) if the (latest) error matches `/\b(family|delta)\b/`, retry with `, family, delta` removed from the columns last used. Any remaining error still returns null.
- counterCards.js → export `VETTED_BRANDS_NOTE`, exactly the string `These are examples, not the only list. A local brand you know and trust counts too, if it meets the same rungs as this card.` Not part of any card, not projected, not in `CARD_COLUMNS`.
- `DEPTH_FIELDS` and `summarize`/`forViewer` stay as they are (free by construction).
- server/lib/schemaContract.test.js → the `fullCard` literal in the "EVERY key cardToRow emits is a declared column" test gains `vetted_brands: [],` (beside `sources: [],`).

## Criteria
- C1 [test] Given an entry with 3 brands, When `projectEntry` runs, Then `card.vetted_brands` deep-equals the entry's array, and it survives `cardToRow` then `rowToCard`.
- C2 [test] Given the source of counterCards.js, Then `CARD_COLUMNS` selects `vetted_brands` and does not select `brands_note`.
- C3 [test] Given a free viewer, When `forViewer(card, {premium:false})` runs, Then `vetted_brands` is present, and `DEPTH_FIELDS` does not include it.
- C4 [test] Given an entry with no key, or a non-array value, Then `card.vetted_brands` is `[]`.
- C5 [test] Given a client whose select fails with a message naming `vetted_brands` when the column list includes it, When `getCard` runs, Then it retries once without `vetted_brands` (keeping `, family, delta`) and returns the card.
- C6 [test] Given an entry with 3 brands, Then `contentUnits` has 6 `vetted_brands` units and `coverage(entry, card).unmapped` is empty; Given the same card with `vetted_brands: []`, Then `coverage` reports unmapped units.
- C7 [test] Given supabase/counter_cards_vetted_brands.sql, Then it adds `vetted_brands jsonb not null default '[]'` and mentions neither `brands_note` nor a depth gate; and schemaContract.test.js's `fullCard` names `vetted_brands`.
- C8 [test] Given counterCards.js, Then `VETTED_BRANDS_NOTE` is exported, equals the exact string above, is at most 30 words, and `projectEntry(entry)` carries no `brands_note` key.
- C9 Given the whole server suite, When `npm test` runs, Then 0 fail.

## Contract
```json
{
  "criteria": [
    {"id": "C1", "impl": ["server/lib/counterCards.js"], "tests": ["server/test/acceptance/vb-1.test.js"], "dependents": ["server/lib/ktightPassthrough.test.js"]},
    {"id": "C2", "impl": ["server/lib/counterCards.js"], "tests": ["server/test/acceptance/vb-1.test.js"], "dependents": []},
    {"id": "C3", "impl": ["server/lib/counterCards.js"], "tests": ["server/test/acceptance/vb-1.test.js"], "dependents": []},
    {"id": "C4", "impl": ["server/lib/counterCards.js"], "tests": ["server/test/acceptance/vb-1.test.js"], "dependents": []},
    {"id": "C5", "impl": ["server/lib/counterCards.js"], "tests": ["server/test/acceptance/vb-1.test.js"], "dependents": []},
    {"id": "C6", "impl": ["server/lib/counterCards.js"], "tests": ["server/test/acceptance/vb-1.test.js"], "dependents": []},
    {"id": "C7", "impl": ["supabase/counter_cards_vetted_brands.sql", "server/lib/schemaContract.test.js"], "tests": ["server/test/acceptance/vb-1.test.js"], "dependents": []},
    {"id": "C8", "impl": ["server/lib/counterCards.js"], "tests": ["server/test/acceptance/vb-1.test.js"], "dependents": []},
    {"id": "C9", "impl": ["server/lib/counterCards.js"], "tests": ["server/lib/schemaContract.test.js"], "dependents": []}
  ],
  "env": {"executables": ["node"], "browsers": [], "temp": "none, no files written by tests", "network": false}
}
```

Env: node 22, cwd `/Users/m1/kristy/server`, no network, no Supabase credentials (the tests inject a fake client).

## Acceptance server/test/acceptance/vb-1.test.js
```js
// vb-s1 acceptance: vetted_brands column, projection, passthrough, shared note (C1-C8).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import {
  projectEntry, cardToRow, rowToCard, forViewer, DEPTH_FIELDS, contentUnits, coverage, getCard, VETTED_BRANDS_NOTE,
} from '../../lib/counterCards.js';

const SERVER = join(dirname(fileURLToPath(import.meta.url)), '../..');
const ROOT = join(SERVER, '..');
const src = readFileSync(join(SERVER, 'lib/counterCards.js'), 'utf8');
const BRANDS = [
  { name: 'Meadow Ridge Farm', why: 'Certified Humane pasture-raised chicken, moved to fresh grass daily.', source: 'https://example.org/a', owner: 'Family owned.' },
  { name: 'Oak Hollow', why: 'Pasture-raised hens, with the Certified Humane seal.', source: 'https://example.org/b', owner: 'Family owned.' },
  { name: 'Quiet Creek Farm', why: 'Raised on pasture and finished on grass, seal on the carton.', source: 'https://example.org/c', owner: 'Family owned.' },
];
const entry = { id: 'vb_probe', title: 'Probe', category: 'produce', decision: 'A headline.', vetted_brands: BRANDS };

test('C1 projectEntry carries vetted_brands and it survives the row mapping', () => {
  const card = projectEntry(entry);
  assert.deepEqual(card.vetted_brands, BRANDS);
  const row = cardToRow(card);
  assert.deepEqual(row.vetted_brands, BRANDS);
  assert.deepEqual(rowToCard(row).vetted_brands, BRANDS);
});

test('C2 CARD_COLUMNS selects vetted_brands and not brands_note', () => {
  const m = src.match(/const CARD_COLUMNS =([\s\S]*?);/);
  assert.ok(m, 'CARD_COLUMNS must be found');
  const cols = m[1].match(/'([^']*)'/g).join('').replace(/'/g, '').split(',').map((c) => c.trim());
  assert.ok(cols.includes('vetted_brands'));
  assert.ok(!cols.includes('brands_note'));
});

test('C3 free viewers receive vetted_brands; it is not a depth field', () => {
  assert.ok(!DEPTH_FIELDS.includes('vetted_brands'));
  assert.deepEqual(forViewer(projectEntry(entry), { premium: false }).vetted_brands, BRANDS);
});

test('C4 absent or malformed key projects to []', () => {
  const { vetted_brands, ...rest } = entry;
  assert.deepEqual(projectEntry(rest).vetted_brands, []);
  assert.deepEqual(projectEntry({ ...rest, vetted_brands: 'x' }).vetted_brands, []);
});

test('C5 a select that fails on vetted_brands retries without it and keeps family/delta', async () => {
  const seen = [];
  const client = {
    from() {
      return {
        select(cols) {
          seen.push(cols);
          const q = {
            eq: () => q, limit: () => q, order: () => q,
            then(resolve) {
              if (/vetted_brands/.test(cols)) resolve({ data: null, error: { message: 'column counter_cards.vetted_brands does not exist' } });
              else resolve({ data: [{ slug: 'vb_probe', do_line: 'Do it.' }], error: null });
            },
          };
          return q;
        },
      };
    },
  };
  const card = await getCard('vb_probe', client);
  assert.equal(seen.length, 2, 'one retry');
  assert.ok(/vetted_brands/.test(seen[0]));
  assert.ok(!/vetted_brands/.test(seen[1]));
  assert.ok(/, family, delta/.test(seen[1]), 'family/delta stay on the retry');
  assert.equal(card?.slug, 'vb_probe');
});

test('C6 contentUnits and coverage see the brands', () => {
  const units = contentUnits(entry).filter((u) => u.field === 'vetted_brands');
  assert.equal(units.length, 6);
  const card = projectEntry(entry);
  assert.deepEqual(coverage(entry, card).unmapped, []);
  assert.ok(coverage(entry, { ...card, vetted_brands: [] }).unmapped.length > 0, 'a card that lost its brands must report unmapped units');
});

test('C7 the SQL adds the column and the schema contract names it', () => {
  const sql = readFileSync(join(ROOT, 'supabase/counter_cards_vetted_brands.sql'), 'utf8');
  assert.match(sql, /add column if not exists vetted_brands jsonb not null default '\[\]'/i);
  assert.ok(!/brands_note/.test(sql));
  assert.ok(/vetted_brands/.test(readFileSync(join(SERVER, 'lib/schemaContract.test.js'), 'utf8')));
});

test('C8 the shared note is one constant, not a card field', () => {
  assert.equal(VETTED_BRANDS_NOTE, 'These are examples, not the only list. A local brand you know and trust counts too, if it meets the same rungs as this card.');
  assert.ok(VETTED_BRANDS_NOTE.split(/\s+/).length <= 30);
  assert.ok(!('brands_note' in projectEntry(entry)));
});
```

## Builder context
Example: server/lib/ktightPassthrough.test.js
Files:
- server/lib/counterCards.js — holds `projectEntry`, `contentUnits`, `coverage`, `CARD_COLUMNS`, `selectCards`; all edits land here.
- server/lib/schemaContract.test.js — the `fullCard` literal and the SQL-declared-columns check; `vetted_brands` must be a declared column once the SQL exists.
- server/lib/ktightPassthrough.test.js — the pattern for a free field surviving every hop; do not break it.
- server/lib/perimeter.js — imported by counterCards.js (`questionEntries`); read only, never edited.
- supabase/counter_cards_ktight.sql — the migration comment style to mirror.
Contracts: `export const VETTED_BRANDS_NOTE: string`; `projectEntry(entry, {doLine})` gains key `vetted_brands: object[]`; `CARD_COLUMNS` string gains `vetted_brands`; no new function signature.
Gotchas:
- `schemaContract.test.js` reads every `supabase/*.sql`; the new SQL file must use the plain `alter table counter_cards add column if not exists ...` form so its parser sees the column (see the ktight file).
- The note is deliberately NOT a column or card field: a per-card note would need a migration, a lint and an iOS key for one identical sentence. Tried and rejected: `brands_note` per card family.
- Do not touch `DEPTH_FIELDS`, `summarize` or `forViewer`: the Counter is free in full (`paidBoundary.test.js` pins it).
- Order matters in the fallback: the legacy `family, delta` retry must still work when only those columns are missing, so strip `, vetted_brands` first and test `family|delta` against the latest error.
- `coverage`'s haystack is normalized by `norm`; join brand name and why as separate strings like the other fields.
- Suite runtime about 35 s; do not run the iOS side.

## ANCHOR server/lib/counterCards.js:455
```
    instead: String(entry.instead || '').trim() || null,

    // KTIGHT: FREE, like `instead`. 1-3 short steps for picking the thing at the shelf, and
    // the plain science behind the verdict. [] / null when the entry has not authored them.
    pick_steps: Array.isArray(entry.pick_steps) ? entry.pick_steps : [],
    science: String(entry.science || '').trim() || null,
```

## ANCHOR server/lib/counterCards.js:507
```
export function contentUnits(entry) {
  const out = [];
  const push = (field, text) => {
    const t = String(text || '').trim();
    if (t) out.push({ field, text: t });
  };
  push('decision', entry.decision);
  push('delta', entry.delta);
  push('why', entry.why);
  push('card_why', entry.card_why);
  push('tier_note', entry.tier_note);
  for (const s of sentences(entry.short_answer)) push('short_answer', s);
```

## ANCHOR server/lib/counterCards.js:534
```
export function coverage(entry, card) {
  const haystack = norm(
    [
      card.headline,
      card.delta,
      card.why,
      card.detail,
      card.kristy_take,
      card.cta_item,
      card.eyebrow,
      card.tier_note,
      ...(card.look_for || []),
      ...(card.watch_out || []),
      ...(card.labels_decoded || []).map((l) => `${l.term} ${l.meaning}`),
      ...(card.sources || []),
    ].join('   ')
```

## ANCHOR server/lib/counterCards.js:674
```
  // from this list is served as undefined, which for a free field means the redirect
  // silently stops rendering — the same shape as `essential` gating the eight essentials.
  'slug, section, topic, kind, eyebrow, headline, do_line, tier, cta_item, instead, pick_steps, science, why, ' +
  'look_for, watch_out, tier_note, detail, kristy_take, labels_decoded, sources, aliases, source, use_count, ' +
  // Keep the essentials shelf and its authored order on every read path.
  'essential, essential_rank, family, delta';

// A real select, never a head:true count — PostgREST answers 204 / null / no error for a
// table that does not exist, which reads as "present, empty" and would render the counter
// as an empty store rather than as a degraded one.
async function selectCards(client, apply) {
  if (!client) return null;
  try {
    let { data, error } = await apply(client.from(TABLE).select(CARD_COLUMNS));
    // family/delta ship in additive SQL; until it is applied, read the legacy columns.
    if (error && /\b(family|delta)\b/.test(error.message || '')) {
      ({ data, error } = await apply(client.from(TABLE).select(CARD_COLUMNS.replace(', family, delta', ''))));
    }
    if (error) return null;
    return (data || []).map(rowToCard);
  } catch {
    return null;
```

## ANCHOR server/lib/schemaContract.test.js:112
```
  const fullCard = {
    slug: 'gen_probe',
    family: 'fam_probe',
    delta: 'A specific exception.',
    section: 'produce',
    topic: 'Probe',
    kind: 'shelf',
    eyebrow: 'Probe',
    headline: 'A headline.',
    do: 'Check the thing.',
    tier: 'established',
    cta_item: null,
    why: 'Because.',
    look_for: ['a'],
    watch_out: ['b'],
    tier_note: 'Why this tier.',
    detail: '',
    kristy_take: '',
    labels_decoded: [],
    sources: [],
    aliases: ['probe'],
    source: 'generated',
    query_seed: 'probe',
    use_count: 0,
```

## ANCHOR [new-file] supabase/counter_cards_vetted_brands.sql
