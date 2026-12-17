// Fixture test: vetted_brands reaches the screen as {name, why} only. The card view renders
// `card.vettedBrands` and nothing else of the brand, so this projection is the whole path.
// Usage (from app/):  node --test scripts/test-vetted-brands.ts
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { decodeCard } from '../src/api/counter.ts';

const base = { slug: 'fixture', headline: 'A headline.', kind: 'shelf', tier: 'established' };

test('renders name and why only; source, owner, stores never cross', () => {
  const card = decodeCard({
    ...base,
    vetted_brands: [
      { name: '  Brand A ', why: ' Pasture-raised, soy-free feed. ', source: 'https://x', owner: 'Parent Co', stores: ['Store'] },
      { name: 'Brand B', why: 'Small herd.', owner: 'Other Co' },
    ],
  });
  const brands = card.vettedBrands;
  assert.ok(brands && brands.length === 2, 'both brands survive');
  assert.deepEqual(brands, [
    { name: 'Brand A', why: 'Pasture-raised, soy-free feed.' },
    { name: 'Brand B', why: 'Small herd.' },
  ]);
  for (const b of brands) assert.deepEqual(Object.keys(b).sort(), ['name', 'why']);
  const text = JSON.stringify(card);
  for (const leak of ['Parent Co', 'Other Co', 'https://x', 'Store']) assert.ok(!text.includes(leak), `${leak} leaked`);
});

test('absent, null, empty and all-blank render nothing', () => {
  for (const v of [undefined, null, [], [{ name: ' ', why: 'x' }, { name: 'y', why: '' }], 'nope']) {
    assert.equal(decodeCard({ ...base, vetted_brands: v }).vettedBrands, null, JSON.stringify(v));
  }
});

test('a present card missing a required field throws (never a false honest miss)', () => {
  assert.throws(() => decodeCard({ slug: 'x', kind: 'shelf', tier: 'established' }));
});
