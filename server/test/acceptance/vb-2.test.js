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

test('C2b stores is optional and closed-list', () => {
  assert.deepEqual(codes(withItem(0, { stores: ['Whole Foods', 'Sprouts'] })), [], 'valid stores');
  assert.deepEqual(codes(withItem(0, { stores: ['Sprouts', 'Costco'] })), [], 'valid stores');
  assert.deepEqual(codes(withItem(0, { stores: ["Trader Joe's"] })), ['VB_STORES'], "Trader Joe's not allowed");
  assert.deepEqual(codes(BASE), [], 'absent stores');
  assert.deepEqual(codes(withItem(0, { stores: [] })), ['VB_STORES'], 'empty array');
  assert.deepEqual(codes(withItem(0, { stores: ['Kroger'] })), ['VB_STORES'], 'unknown store');
  assert.deepEqual(codes(withItem(0, { stores: ['Sprouts', 'Sprouts'] })), ['VB_STORES'], 'duplicate');
  assert.deepEqual(codes(withItem(0, { stores: 'Sprouts' })), ['VB_STORES'], 'non-array');
  assert.deepEqual(codes(withItem(0, { stores: ['Sprouts'], logo: 'x' })), ['VB_KEYS'], 'other extra key still VB_KEYS');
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
