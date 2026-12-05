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

test('C1b brands carrying stores pass through unchanged', () => {
  const withStores = BRANDS.map((b, i) => (i === 0 ? { ...b, stores: ['Whole Foods', 'Sprouts'] } : b));
  const card = projectEntry({ ...entry, vetted_brands: withStores });
  assert.deepEqual(card.vetted_brands, withStores);
  assert.deepEqual(rowToCard(cardToRow(card)).vetted_brands, withStores);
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
