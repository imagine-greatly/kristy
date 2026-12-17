// kristy-ios Networking/CounterModels.swift + the counter half of KristyAPI.swift.
// The wire contract is server/routes/counter.js and server/lib/counterCards.js.
// Pure TS: node scripts and tests import this exact file.
import { http } from './client.ts';

/** `home` is kitchen technique and never offers a cart add. Unknown never blanks the counter. */
export type CardKind = 'shelf' | 'home' | 'unknown';
/** Never rendered as a chip: the tier shows only as `tierNote`, the sentence. */
export type CardTier = 'established' | 'kristys_standard' | 'time_tested' | 'credible_concern' | 'unknown';

export type VettedBrand = { name: string; why: string };

export type CounterCard = {
  slug: string;
  section: string | null;
  kind: CardKind;
  eyebrow: string | null;
  topic: string | null;
  headline: string;
  tier: CardTier;
  tierNote: string | null;
  doLine: string | null;
  ctaItem: string | null;
  instead: string | null;
  why: string | null;
  lookFor: string[] | null;
  watchOut: string[] | null;
  pickSteps: string[] | null;
  science: string | null;
  delta: string | null;
  family: string | null;
  /** Normalized: name and why only, trimmed, blanks dropped; null when none remain. */
  vettedBrands: VettedBrand[] | null;
};

export type CardRow = { slug: string; eyebrow: string | null; headline: string; kind: CardKind; tier: CardTier };
export type SectionShortcut = { q: string; id: string };
export type CounterSection = {
  id: string;
  title: string;
  blurb: string | null;
  thinNote: string | null;
  shortcuts: SectionShortcut[];
  cards: CardRow[];
};
export type AisleBriefing = { id: string; title: string; section: string; rule: string; checks: string[] };

export type CounterAskResponse = {
  /** The honest miss: no card, `line` is the whole answer. */
  outOfScope: boolean;
  line: string | null;
  card: CounterCard | null;
};

// VettedBrand.note, byte for byte: the server's shared sentence.
export const VETTED_BRAND_NOTE =
  'These are examples, not the only list. A local brand you know and trust counts too, if it meets the same rungs as this card.';

// ---- decoding -------------------------------------------------------------------------

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => v != null && typeof v === 'object' && !Array.isArray(v);
const optStr = (v: unknown): string | null => (typeof v === 'string' ? v : null);
const optStrList = (v: unknown): string[] | null =>
  Array.isArray(v) ? v.filter((s): s is string => typeof s === 'string') : null;
function reqStr(o: Obj, key: string): string {
  const v = o[key];
  if (typeof v !== 'string') throw new Error(`missing string "${key}"`);
  return v;
}
const KINDS: readonly CardKind[] = ['shelf', 'home'];
const TIERS: readonly CardTier[] = ['established', 'kristys_standard', 'time_tested', 'credible_concern'];
function kindOf(o: Obj): CardKind {
  const v = reqStr(o, 'kind');
  return (KINDS as readonly string[]).includes(v) ? (v as CardKind) : 'unknown';
}
function tierOf(o: Obj): CardTier {
  const v = reqStr(o, 'tier');
  return (TIERS as readonly string[]).includes(v) ? (v as CardTier) : 'unknown';
}

/** Trimmed, blanks dropped; null for [], all-blank, null and absent (CounterCard.pickSteps). */
function cleanList(v: unknown): string[] | null {
  const items = (optStrList(v) ?? []).map((s) => s.trim()).filter(Boolean);
  return items.length ? items : null;
}
function cleanText(v: unknown): string | null {
  const s = optStr(v)?.trim() ?? '';
  return s ? s : null;
}

/**
 * The only path from wire to screen for vetted brands. Projects each entry to {name, why}:
 * `source`, `owner`, `stores` or any other key never leaves this function.
 */
export function vettedBrands(v: unknown): VettedBrand[] | null {
  if (!Array.isArray(v)) return null;
  const brands = v
    .filter(isObj)
    .map((b) => ({ name: (optStr(b.name) ?? '').trim(), why: (optStr(b.why) ?? '').trim() }))
    .filter((b) => b.name && b.why);
  return brands.length ? brands : null;
}

export function decodeCard(raw: unknown): CounterCard {
  if (!isObj(raw)) throw new Error('card is not an object');
  return {
    slug: reqStr(raw, 'slug'),
    section: optStr(raw.section),
    kind: kindOf(raw),
    eyebrow: optStr(raw.eyebrow),
    topic: optStr(raw.topic),
    headline: reqStr(raw, 'headline'),
    tier: tierOf(raw),
    tierNote: optStr(raw.tier_note),
    doLine: optStr(raw.do),
    ctaItem: optStr(raw.cta_item),
    instead: optStr(raw.instead),
    why: optStr(raw.why),
    lookFor: optStrList(raw.look_for),
    watchOut: optStrList(raw.watch_out),
    pickSteps: cleanList(raw.pick_steps),
    science: cleanText(raw.science),
    delta: optStr(raw.delta),
    family: optStr(raw.family),
    vettedBrands: vettedBrands(raw.vetted_brands),
  };
}

function decodeRow(raw: unknown): CardRow {
  if (!isObj(raw)) throw new Error('row is not an object');
  return {
    slug: reqStr(raw, 'slug'),
    eyebrow: optStr(raw.eyebrow),
    headline: reqStr(raw, 'headline'),
    kind: kindOf(raw),
    tier: tierOf(raw),
  };
}

function decodeSection(raw: unknown): CounterSection {
  if (!isObj(raw)) throw new Error('section is not an object');
  return {
    id: reqStr(raw, 'id'),
    title: reqStr(raw, 'title'),
    blurb: optStr(raw.blurb),
    thinNote: optStr(raw.thinNote),
    shortcuts: (Array.isArray(raw.shortcuts) ? raw.shortcuts : [])
      .filter(isObj)
      .map((s) => ({ q: reqStr(s, 'q'), id: reqStr(s, 'id') })),
    cards: (Array.isArray(raw.cards) ? raw.cards : []).map(decodeRow),
  };
}

function field(raw: unknown, key: string): unknown {
  if (!isObj(raw)) throw new Error('response is not an object');
  return raw[key];
}
function list(raw: unknown, key: string): unknown[] {
  const v = field(raw, key);
  if (!Array.isArray(v)) throw new Error(`"${key}" is not a list`);
  return v;
}

/**
 * `card` decodes strictly: a present card that does not fit THROWS rather than reading as
 * the honest miss, because a false miss is a claim about the corpus (CounterAskResponse).
 * `gated`, `upsell`, `personal`, `source`, `score` are not decoded: the counter is free and
 * renders no upgrade ask and no machinery.
 */
export function decodeAsk(raw: unknown): CounterAskResponse {
  if (!isObj(raw)) throw new Error('ask response is not an object');
  return {
    outOfScope: raw.out_of_scope === true,
    line: optStr(raw.line),
    card: raw.card == null ? null : decodeCard(raw.card),
  };
}

// ---- endpoints ------------------------------------------------------------------------

const enc = encodeURIComponent;

export const counterAPI = {
  sections: () => http.get('/api/counter/sections', (r) => list(r, 'sections').map(decodeSection)),
  section: (id: string) => http.get(`/api/counter/sections/${enc(id)}`, decodeSection),
  aisles: () =>
    http.get('/api/counter/aisles', (r) =>
      list(r, 'aisles')
        .filter(isObj)
        .map((a) => ({
          id: reqStr(a, 'id'),
          title: reqStr(a, 'title'),
          section: reqStr(a, 'section'),
          rule: reqStr(a, 'rule'),
          checks: optStrList(a.checks) ?? [],
        })),
    ),
  /** A browse open counts: the server bumps use_count here, as Swift's card screen does. */
  card: (slug: string) => http.get(`/api/counter/cards/${enc(slug)}`, decodeCard),
  cardFull: (slug: string) => http.get(`/api/counter/cards/${enc(slug)}/full`, (r) => decodeCard(field(r, 'card'))),
  /** The question goes up exactly as typed; scope is the server's call. */
  ask: (query: string) => http.post('/api/counter/ask', { query }, decodeAsk),
};

/** Display translation from server/lib/sectionRules.js (AisleBriefing.browseSectionID). */
export function browseSectionID(aisleSection: string): string {
  const map: Record<string, string> = {
    aisle_produce: 'produce',
    aisle_meat_eggs: 'meat',
    aisle_seafood: 'seafood',
    aisle_dairy_alt: 'eggs_dairy',
    aisle_pantry_bulk: 'bulk_pantry',
    aisle_frozen: 'frozen',
  };
  return map[aisleSection] ?? aisleSection;
}
