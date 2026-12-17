// Drives the live server through the app's own client and decoders (src/api), read-only GETs,
// plus at most two asks (POST /counter/ask may spend model budget; never loop it).
// Usage (from app/):  node --env-file=.env scripts/live-counter.ts [--ask]
import { counterAPI, decodeCard, type CounterCard } from '../src/api/counter.ts';

const fail = (msg: string): never => {
  console.error(`FAIL ${msg}`);
  process.exit(1);
};
const ok = (msg: string) => console.log(`ok   ${msg}`);

const sections = await counterAPI.sections();
// Non-empty at the collection, before any per-item check.
if (sections.length === 0) fail('no sections');
const rows = sections.flatMap((s) => s.cards);
if (rows.length === 0) fail('sections carry no cards');
ok(`GET /api/counter/sections: ${sections.length} sections, ${rows.length} rows (${sections.map((s) => s.id).join(', ')})`);

const first = sections.find((s) => s.cards.length > 0) ?? fail('no section with cards');
const section = await counterAPI.section(first.id);
if (section.cards.length === 0) fail(`section ${first.id} empty`);
ok(`GET /api/counter/sections/${first.id}: ${section.cards.length} cards, ${section.shortcuts.length} shortcuts`);

const aisles = await counterAPI.aisles();
ok(`GET /api/counter/aisles: ${aisles.length} briefings`);

// /full, not /cards/:slug: a check must not bump use_count on the live corpus.
const card = await counterAPI.cardFull(first.cards[0].slug);
if (!card.headline) fail('card has no headline');
ok(`GET /api/counter/cards/${card.slug}/full: "${card.headline}" tierNote=${!!card.tierNote} do=${!!card.doLine} why=${!!card.why}`);

// Every card the corpus serves decodes through the app decoder; count vetted_brands coverage.
const res = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/api/counter/cards`);
const all = ((await res.json()) as { cards: unknown[] }).cards;
if (!all?.length) fail('corpus empty');
const decoded: CounterCard[] = all.map((c) => decodeCard(c));
const withBrands = decoded.filter((c) => c.vettedBrands);
ok(`GET /api/counter/cards: ${decoded.length} cards decode; ${withBrands.length} carry vetted_brands`);

const notFound = await counterAPI.cardFull('no_such_card_slug').then(
  () => 'resolved',
  (e: { error?: { kind: string } }) => e.error?.kind,
);
if (notFound !== 'notFound') fail(`unknown slug mapped to ${notFound}`);
ok('unknown slug -> notFound');

if (process.argv.includes('--ask')) {
  const hit = await counterAPI.ask('Wild or farmed salmon');
  ok(`ask #1 "Wild or farmed salmon": card=${hit.card?.slug ?? 'none'} outOfScope=${hit.outOfScope} line=${JSON.stringify(hit.line)}`);
  const miss = await counterAPI.ask('How do I change a car tire');
  ok(`ask #2 "How do I change a car tire": card=${miss.card?.slug ?? 'none'} outOfScope=${miss.outOfScope} line=${JSON.stringify(miss.line)}`);
}
console.log('PASS');
