import { AISLE_IDS, isQuestionEntry } from './perimeter.js';
// The counter card's shape rules, as executable checks.
//
// WHY THIS IS A MODULE AND NOT A SCRIPT: Pass 3 generates cards for questions the KB
// cannot answer, and a generated card renders in exactly the same component as a curated
// one. A bar that only ran over the authored corpus would hold for 80 cards and then let
// every card after them through. `lintCard` takes a CARD — curated or generated — so the
// generation path can refuse to persist one that fails, and the test suite can hold the
// authored corpus to the identical rules.
//
// Every rule here was a defect found by hand on 2026-07-31 and written down so it cannot
// recur silently. The reasoning for each is in docs/do-lines-review.md.

/* ═══════════════════════════ Words ═══════════════════════════ */

// Hyphenated compounds and possessives are ONE word: "grass-finished" and "farmers’-market"
// are single things a shopper looks for, and splitting them would make the 14-word bar
// punish precision.
export const words = (s) => (String(s || '').match(/[\w’'-]+/g) || []).length;

/* ═══════════════════════════ The tier note ═══════════════════════════ */

// THE TIER NOTE IS AUTHORED, NOT DEFINED. It must say why THIS card's call carries THIS
// tier — not what the tier means in general.
//
// The whole corpus failed this. 75 of 80 curated cards fell back to the KB's rubric, so a
// reader tapping into a card about picking a cantaloupe was told "Strong scientific
// consensus, major health organization classification, or regulatory action in multiple
// countries". The tier chip is the one piece of the card that says what KIND of claim it
// is, and pointing all of them at four generic definitions retires that signal entirely.
//
// The rubric belongs in the PROMPT, as guidance for choosing a tier. It may never appear
// in output.
import perimeterKb from '../kristy_perimeter_kb.json' with { type: 'json' };
import doLines from './doLines.json' with { type: 'json' };
import { sectionForCategory, DEPTH_FIELDS, VETTED_BRANDS_NOTE } from './counterCards.js';
import { statesIn } from './listMatch.js';
import { claimLockViolations } from './counterClaimLock.js';

const RUBRICS = Object.values(perimeterKb.evidence_tiers || {});

const normText = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/[^a-z0-9']+/g, ' ')
    .trim();

// Six consecutive words shared with a rubric is a quotation, not a coincidence — it also
// catches the paraphrase that keeps the rubric's spine and swaps a word or two.
const SHARED_RUN = 6;

export function echoesRubric(note) {
  const n = normText(note);
  if (!n) return false;
  for (const rubric of RUBRICS) {
    const r = normText(rubric);
    if (!r) continue;
    if (r.includes(n) || n.includes(r)) return true;
    const rw = r.split(' ');
    for (let i = 0; i + SHARED_RUN <= rw.length; i++) {
      if (n.includes(rw.slice(i, i + SHARED_RUN).join(' '))) return true;
    }
  }
  return false;
}

/* THE TIER NOTE SITS UNDER THE FRONT (ITEM-CARDS-PLAN D1). Every curated card's shopper-
   facing do line is overridden by doLines.json, and the tier note now sits under the front
   (the KB `decision`), so it may comment on either. Where the note shares vocabulary with
   neither the front nor the do line, the sentence explaining the tier is explaining a call
   the shopper cannot see. Word overlap, no model: content words are ≥4 letters after
   dropping the grammar words below. Knobs tuned to the 25 the 2026-09-16 hand count found. */
const TIER_NOTE_MIN_WORD = 4;
const TIER_NOTE_STOP = new Set([
  'that', 'this', 'with', 'from', 'have', 'will', 'when', 'what', 'than', 'then', 'them',
  'they', 'their', 'there', 'here', 'into', 'onto', 'only', 'also', 'been', 'were', 'does',
  'your', 'more', 'most', 'much', 'some', 'same', 'each', 'over', 'under', 'about', 'which',
  'while', 'because', 'before', 'after', 'still', 'just', 'even', 'make', 'made', 'makes',
  'need', 'needs',
]);
const contentWords = (s) =>
  new Set(
    (normText(s).match(/[a-z][a-z'-]*/g) || [])
      .map((w) => w.replace(/'s$/, ''))
      .filter((w) => w.length >= TIER_NOTE_MIN_WORD && !TIER_NOTE_STOP.has(w))
  );
const overlaps = (a, b) => [...contentWords(a)].some((w) => contentWords(b).has(w));

/** True when the note shares no content word with the do line it renders under NOR with the front (decision) it explains. */
export function tierNoteOrphaned(card, doLine) {
  const note = card?.tier_note;
  const decision = card?.decision ?? card?.headline;
  if (!note || !doLine || !decision) return false;
  return !overlaps(note, doLine) && !overlaps(note, decision);
}

// Ratchet. Each IC-3b..IC-8b piece rewrites the tier_note of its batch ids found here and
// removes them; emptied by IC-8b. Never add an id.
export const TIER_NOTE_ORPHANED_PENDING = new Set();

export const MAX_DO_WORDS = 12 + 2;

// An alias is matched as a phrase inside a question, so it has to be a subject phrase
// rather than a sentence. Past four words it stops appearing verbatim in real questions.
export const MAX_ALIAS_WORDS = 4;
export const MAX_HEADLINE_WORDS = 14; // [PLACEHOLDER] item-card fronts (ITEM-CARDS-PLAN IC-1)

// The redirect is ONE sentence on the free summary, sitting under the do line. Longer than
// this and it is competing with the verdict for the most valuable space on the card.
const MAX_INSTEAD_WORDS = 24;

// Language that turns a fallback into a second verdict.
const CO_EQUAL = /\b(just as good|equally good|either works|either one|both work|no worse|as good as|just as well|equally fine)\b/i;

/* The things a headline REFUSES, so a redirect can be checked against them.

   A verdict states a standard and names what it is standing against — "Wild. Farmed is a
   different fish", "Whole produce. Pre-cut costs more". The second half is the refusal, and
   a redirect that names it is offering the rejected thing back. Distinctive words only:
   grammar and the subject noun are shared by construction and carry no signal. */
function refusedTerms(headline) {
  const text = String(headline || '');
  // Everything after the first sentence break is where the refusal lives; the first
  // sentence is the STANDARD.
  const [standard = '', ...rest] = text.split(/[.;]/);
  const words = (t) =>
    t.toLowerCase().replace(/[^a-z\s-]/g, ' ').split(/\s+/).filter(Boolean);

  /* ⚠️ A WORD IN BOTH CLAUSES IS THE SUBJECT, NOT THE REFUSAL, and dropping this makes the
     check fire on correct cards. `beef_grassfed_vs_grainfed` reads "Grass-fed and
     grass-finished. Grass-fed alone is still a feedlot finish" — "grass" sits in the
     standard AND in the thing being refused, so a redirect naming grass-finished ground
     beef (which fully MEETS the standard, just in a cheaper cut) would be rejected as a
     lesser version of what the headline turned down. The refusal is only ever the words the
     standard does not also claim. */
  const inStandard = new Set(words(standard));
  return [...new Set(
    words(rest.join(' ')).filter(
      (w) => w.length >= 5 && !GRAMMAR.has(w) && !NEUTRAL.has(w) && !inStandard.has(w)
    )
  )];
}

/* ═══════════════════════════ Copy hygiene ═══════════════════════════ */

// AMERICAN SPELLING AND TYPOGRAPHIC PUNCTUATION, on every card.
//
// Pass 1 swept the whole corpus for this and the generator never inherited it: the first
// card that shipped to production said "not its netted rind colour". A generated card
// renders in the same component as a curated one and is supposed to be indistinguishable
// from it — a British spelling is the exact kind of tell that makes it distinguishable.
//
// The raw batch of curated entries missed the sweep too, so this is not a generator-only
// rule and it is not applied only to generated cards.
const BRITISH = [
  [/\bcolour(s|ed|ing|ful|less)?\b/gi, 'color$1'],
  [/\bflavour(s|ed|ing|ful|less)?\b/gi, 'flavor$1'],
  [/\bfavour(s|ed|ing|ite|ites)?\b/gi, 'favor$1'],
  [/\bneighbour(s|ing|hood|hoods)?\b/gi, 'neighbor$1'],
  [/\bbehaviour(s|al)?\b/gi, 'behavior$1'],
  [/\blitre(s)?\b/gi, 'liter$1'],
  [/\bfibre(s)?\b/gi, 'fiber$1'],
  [/\bcentre(s|d)?\b/gi, 'center$1'],
  [/\bmetre(s)?\b/gi, 'meter$1'],
  [/\bgrey(ish)?\b/gi, 'gray$1'],
  [/\borganis(e|es|ed|ing|ation|ations)\b/gi, 'organiz$1'],
  [/\brecognis(e|es|ed|ing)\b/gi, 'recogniz$1'],
  [/\banalys(e|es|ed|ing)\b/gi, 'analyz$1'],
  [/\bdefence\b/gi, 'defense'],
  [/\blicence\b/gi, 'license'],
];

// A straight quote or apostrophe. Kristy's copy uses “ ” and ’ everywhere else, so a
// straight one is a card authored outside the house style.
const STRAIGHT_QUOTE = /["']/;

/**
 * Rewrite British spellings to American, preserving the original capitalisation of the
 * first letter. Exported because the corpus needed fixing as well as checking.
 */
export function americanize(text) {
  let out = String(text ?? '');
  for (const [re, replacement] of BRITISH) {
    out = out.replace(re, (match, suffix = '') => {
      const base = replacement.replace('$1', suffix || '');
      // "Colour" → "Color", "colour" → "color".
      return match[0] === match[0].toUpperCase() ? base[0].toUpperCase() + base.slice(1) : base;
    });
  }
  return out;
}

/** Straight quotes and apostrophes → typographic ones. */
export function typographic(text) {
  return String(text ?? '')
    // An apostrophe inside a word is always a right single quote.
    .replace(/(\w)'(\w)/g, '$1’$2')
    .replace(/(\w)'(\s|$|[.,;:!?)])/g, '$1’$2')
    // Opening double quote after start, whitespace or an opening bracket; closing otherwise.
    .replace(/(^|[\s([{—–-])"/g, '$1“')
    .replace(/"/g, '”')
    .replace(/(^|[\s([{])'/g, '$1‘')
    .replace(/'/g, '’');
}

export function britishSpellings(text) {
  const found = [];
  for (const [re] of BRITISH) {
    for (const m of String(text ?? '').matchAll(re)) found.push(m[0]);
  }
  return found;
}

/* ═══════════════════════════ Voice tics ═══════════════════════════ */

// ONE mechanically-detectable AI cadence. REPORT ONLY — it does not fail a card. It is a
// pattern-matcher over prose, and those are wrong often enough that gating on one would
// reject good writing.
//
// TWO OTHER CHECKS WERE TRIED AND DROPPED, both for the same reason: they cannot tell the
// tic from the voice.
//
//   "not X, but Y" where X appears nowhere else — flagged 45% of the corpus. "X, not Y" is
//   the load-bearing shape here, because most of these cards exist to correct a belief:
//   "flagged as a standard, not as settled science", "'Multigrain' is a headcount, not a
//   standard". Separating a strawman from a contrast the reader needs requires knowing
//   whether anyone actually holds the belief, which is not in the text.
//
//   Abstract subject + animate verb — a noun list narrow enough to be quiet catches
//   nothing real, and one wide enough to catch something is noisier than the tic.

const TIC_STOP = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'but', 'by', 'for', 'from', 'has', 'in', 'is',
  'it', 'its', 'no', 'not', 'of', 'on', 'or', 'that', 'the', 'their', 'them', 'then',
  'there', 'they', 'this', 'to', 'up', 'was', 'what', 'when', 'which', 'with', 'you', 'your',
]);

const contentTokens = (s) =>
  (String(s || '').toLowerCase().match(/[a-z][a-z-]{2,}/g) || []).filter((w) => !TIC_STOP.has(w));

/**
 * TIC 1 — the antithesis snapclip. A clause, then the same clause inverted or intensified
 * for weight: "The half of the store with no label. The half that matters most."
 *
 * The test is INFORMATION, not shape. A two-part line is fine — "Whole grain. 'Multigrain'
 * is a headcount, not a standard" earns its second half. It chimes when the second clause
 * repeats a content word from the first and introduces no new noun of its own.
 */
export function antithesisChime(text) {
  const s = String(text || '').trim();
  const parts = s.split(/(?:\.|;|—)\s+/).map((p) => p.trim()).filter((p) => p.split(/\s+/).length >= 2);
  const hits = [];
  for (let i = 1; i < parts.length; i++) {
    const first = new Set(contentTokens(parts[i - 1]));
    const second = contentTokens(parts[i]);
    if (!first.size || !second.length) continue;
    const echoed = second.filter((w) => first.has(w));
    const fresh = second.filter((w) => !first.has(w));
    // Echoes something, and brings nothing of its own.
    if (echoed.length && fresh.length <= 1) {
      hits.push({ echo: echoed[0], clause: parts[i] });
    }
  }
  return hits;
}

/* ═══════════════════════════ Intra-card contradiction ═══════════════════════════ */

// A DEFECT CLASS FOUND BY HAND, 2026-08-01. A do line read "the American Grassfed seal,
// the only whole-life claim on the case" while look_for on the SAME CARD listed two seals
// that both audit the whole life. The card contradicted itself one tap apart, every field
// passed every existing check, and nothing would have caught it.
//
// REPORT ONLY, and it stays that way unless it earns more. The general problem — does
// this card disagree with itself — needs to know what the words mean. What is tractable
// is the narrow shape that actually shipped: an EXCLUSIVITY claim in the verdict or the
// action, next to a field that ENUMERATES more than one of the thing.
//
// MEASURED ON 2026-08-01 across all 82: 5 cards flagged, 2 of them real — the live
// `grassfed_vs_grassfinished` do line making the same false "the only whole-life claim"
// I had just fixed one card over, and `label_cold_pressed_expeller`, whose headline says
// "Only one is mechanical" while its own body explains that expeller-pressed AND
// cold-pressed are both mechanical. Three false positives, all the same shape: "nothing
// else" used to mean "no other INGREDIENTS" (honey, real cheese), where a list elsewhere
// on the card is not an enumeration of the excluded thing. That ratio earns a report.
//
// NARROWING IT TO PROPER NOUNS ONLY WAS TRIED AND REJECTED: it drops to zero hits and
// loses both real finds, because a card enumerates its instances as quoted label terms as
// often as it names certifiers.
//
// A COUNT CHECK WAS BUILT AND DELETED. "A number in the verdict contradicted by a list
// elsewhere" produced 13 hits and NOT ONE was real: "30 ounces", "two months", "three
// things", "both sides of the carton", "the first three ingredients". Every one compares
// a count of something in the WORLD against the length of a list on the CARD, which is a
// category error the shape cannot escape. Same failure as the two checks dropped in
// Pass 3, and dropped on the same standard.

const EXCLUSIVITY = /\b(the only|the sole|nothing else|no other|the one and only|only one)\b/i;

/**
 * The nameable things in a piece of text: multi-word proper nouns (a certifier, a brand,
 * a standard) and quoted terms (a printed label word). These are what a card enumerates
 * when it lists instances, and they are the only enumeration a regex can see honestly.
 */
/* ═══════════════════════════ TIC — the copula abstraction ═══════════════════════════ */

// A SECOND CLAUSE THAT INVERTS THE FIRST AND LANDS ON AN ABSTRACT NOUN.
//
//   "The cart is yours. Keeping it is the membership."
//
// That was caught by eye during the monetization copy pass, and `antithesisChime` PASSED
// it — the two checks look for different things. The chime is LEXICAL: a clause that
// repeats a content word from the one before and brings nothing new. Here nothing is
// repeated at all. The defect is that the second clause restates the relationship in the
// abstract, so it reads as cadence and carries no information a reader can act on.
//
// REPORT-ONLY, deliberately. It fires on a rhetorical shape rather than a checkable fact,
// which is a weaker footing than every other rule in this file, and a noisy report is
// cheap where a noisy failure blocks authoring.
//
// ⚠️ DO NOT PROMOTE THIS OUT OF REPORT-ONLY ON "ZERO FALSE POSITIVES ACROSS THE CORPUS."
// That was the bar this comment used to set, and it is the wrong bar — a check with a
// narrow closed vocabulary produces zero false positives BY CONSTRUCTION, so the number
// measures the size of the word list rather than the quality of the rule.
//
// THE FALSE NEGATIVE, measured 2026-08-09. Any content noun that is not in
// ABSTRACT_PAYLOAD counts as the rescuing concrete noun, so ONE unlisted abstraction
// clears the clause:
//
//     "The trip is over. The record is the point."   → PASSES
//
// `point` is on the list and `record` is not, so `concrete` comes back non-empty and the
// hit is suppressed. `record` is no more concrete than `point`. **The check can only
// catch abstraction it already has the word for**, and the fix is not a longer list:
// abstract nouns are an open class, and every word added moves the same defect one word
// further out. See kristy-ios/CLAUDE.md §1.8e/§1.8f — this is the third link in a chain
// where each checker was written for what the previous one missed and then missed in the
// same direction.
//
// A THIRD SHAPE THIS CANNOT SEE AT ALL: an abstract noun as SUBJECT with a lexical verb
// of existing — "The real food lives on the perimeter." No copula, so the COPULA gate
// never opens, and the abstraction is in the subject rather than the payload. It is
// shipped copy on the frozen web client. Deliberately NOT given a third checker.
const COPULA = /\b(is|are|was|were)\b/i;

// Nouns that name a relationship rather than a thing. A clause whose only payload is one
// of these has told the reader nothing they can do.
const ABSTRACT_PAYLOAD = new Set([
  'membership', 'point', 'difference', 'deal', 'idea', 'trick', 'answer', 'reason',
  'catch', 'question', 'secret', 'purpose', 'upgrade', 'value', 'benefit', 'advantage',
]);

// Words that carry no concreteness of their own, so they cannot rescue a clause: bare
// gerunds of doing, and the pronoun-ish subjects these lines lean on.
const NOT_CONCRETE = new Set([
  'keeping', 'saving', 'having', 'being', 'doing', 'getting', 'making', 'taking',
  'that', 'this', 'these', 'those', 'one', 'ones', 'yours', 'ours', 'theirs',
]);

/**
 * The copula-abstraction hits in a string. Empty is the passing state.
 * @returns {Array<{clause:string, noun:string}>}
 */
export function copulaAbstraction(text) {
  const s = String(text || '').trim();
  const parts = s.split(/(?:\.|;|—)\s+/).map((p) => p.trim()).filter((p) => p.split(/\s+/).length >= 2);
  const hits = [];
  for (let i = 1; i < parts.length; i++) {
    const p = parts[i];
    if (!COPULA.test(p)) continue;
    const toks = contentTokens(p);
    const abstract = toks.filter((t) => ABSTRACT_PAYLOAD.has(t));
    if (!abstract.length) continue;
    const concrete = toks.filter((t) => !ABSTRACT_PAYLOAD.has(t) && !NOT_CONCRETE.has(t));
    if (concrete.length === 0) hits.push({ clause: p, noun: abstract[0] });
  }
  return hits;
}

export function nameables(text) {
  const s = String(text || '');
  const propers = s.match(/\b[A-Z][a-z]+(?:\s+(?:by\s+)?[A-Z][A-Za-z]+)+\b/g) || [];
  const quoted = [...s.matchAll(/[‘“]([^’”]{2,40})[’”]/g)].map((m) => m[1].trim());
  return [...new Set([...propers, ...quoted])];
}

/**
 * Where a card appears to disagree with itself. Empty is the passing state, and a hit is
 * a prompt to look, never a verdict.
 *
 * @returns {Array<{code:string, detail:string}>}
 */
export function contradictions(card) {
  const out = [];
  const verdict = [card?.headline, card?.do ?? card?.do_line].filter(Boolean).map(String);
  const elsewhere = {
    why: card?.why,
    detail: card?.detail,
    kristy_take: card?.kristy_take,
    look_for: (card?.look_for || []).join(' · '),
    watch_out: (card?.watch_out || []).join(' · '),
    labels_decoded: (card?.labels_decoded || []).map((l) => `${l?.term} ${l?.meaning}`).join(' · '),
  };

  // 1. Exclusivity in the verdict, enumeration everywhere else.
  const exclusive = verdict.find((t) => EXCLUSIVITY.test(t));
  if (exclusive) {
    for (const [field, text] of Object.entries(elsewhere)) {
      const named = nameables(text);
      if (named.length >= 2) {
        out.push({
          code: 'CONTRADICTION_EXCLUSIVITY',
          detail: `"${exclusive.match(EXCLUSIVITY)[0]}" in the verdict, but ${field} names ${named.length}: ${named
            .slice(0, 3)
            .map((n) => `"${n}"`)
            .join(', ')}`,
        });
      }
    }
  }

  return out;
}

/**
 * Report the tics on a card. Never part of lintCard — these do not gate anything.
 */
export function voiceTics(card) {
  const fields = {
    headline: card?.headline,
    do: card?.do ?? card?.do_line,
    why: card?.why,
    tier_note: card?.tier_note,
  };
  const out = [];
  for (const [field, text] of Object.entries(fields)) {
    if (!text) continue;
    for (const h of antithesisChime(text)) {
      out.push({ code: 'TIC_ANTITHESIS', field, detail: `"${h.clause}" echoes "${h.echo}" and adds nothing` });
    }
  }
  out.push(...contradictions(card).map((c) => ({ ...c, field: 'card' })));
  return out;
}

/* ═══════════════════════════ One verdict per headline ═══════════════════════════ */

// THE HEDGE MAY NOT LIVE IN THE VERDICT. The corpus shipped nine headlines shaped
// "standard, then retreat" — "Wild if it is in reach. Farmed or nothing, buy the farmed",
// "Grass-fed when the price is fair. Otherwise regular beef", "Worth it if the budget
// stretches. Otherwise the plain carton". Each is two verdicts where the second cancels
// the first, and Kristy negotiates with herself before the shopper has asked. The
// standard goes in the headline undiluted; the fallback moves to look_for or watch_out,
// where it reads as practical rather than as a retreat.
//
// A TWO-CLAUSE HEADLINE IS NOT THE DEFECT, and this is the whole difficulty. Four
// headlines split by TYPE or USE CASE and are correct:
//
//   "Organic on thin-skinned produce. Conventional on anything peeled."
//   "Meaningful on beef and dairy. A freebie on chicken and pork."
//   "Pay for grade on a quick-cooked steak. Skip it on anything braised."
//   "80/20 for burgers. 90/10 for anything you drain."
//
// Those are discrimination — the standard differs by what is in your hand. Banning two
// clauses would delete them along with the hedges, so the check tests WHAT THE SECOND
// CLAUSE IS CONDITIONED ON instead. A condition about the FOOD is discrimination. A
// condition about the SHOPPER'S CIRCUMSTANCES — their budget, what the store happens to
// stock, how much time they have — is the retreat.

// The fallback stated outright. `otherwise` and `unless` have no innocent reading in a
// verdict, and neither does the "X or nothing, buy the X" construction.
//
// "or nothing" needs the comma or a following imperative: "Clean seawater or nothing
// means yes" is a description of a smell, not a fallback, and it was the false positive
// that made a bare /or nothing/ useless.
const FALLBACK_OUTRIGHT = [
  [/\botherwise\b/i, 'otherwise'],
  [/\bunless\b/i, 'unless'],
  [/\bor nothing,/i, 'or nothing,'],
  [/\bor nothing\b\s+(buy|take|get|grab)\b/i, 'or nothing + imperative'],
];

// A conditional marker. On its own this proves nothing — "Wash it when you eat it" is
// temporal and correct — so it only counts alongside a circumstance below.
export const LADDER_OPENER = /^If you can['’]t get ([^:]{2,40}): /;
const CONDITIONAL = /\b(if|when|whenever|where|as long as|provided)\b/i;

// THE SHOPPER'S CIRCUMSTANCES. This list is the load-bearing part of the check: a
// condition drawn from here is about the person, not the food, and a standard that bends
// to it is a standard being withdrawn.
const CIRCUMSTANCE =
  /\b(budget|price|prices|priced|afford|affordable|cost|costs|money|cheap|cheaper|expensive|worth it|stretch(es)?|fair|reasonable|close)\b|\b(in reach|available|in stock|they have it|the store (has|carries|stocks)|it is there|there is (any|some)|you can find|carries it)\b|\b(time|hurry|busy|quick enough|convenience|convenient)\b|\b(you want|you like|you prefer|if that matters|you care)\b/i;

// A QUESTION IN THE HEADLINE IS A CONDITIONAL FRAME. "Paying grass-fed prices? Buy
// grass-FINISHED" reads as firm and is still "if you are paying…". The card states the
// standard for everyone or it is not a standard.
const QUESTION_FRAME = /\?/;

// THE RETREAT WITH NO KEYWORD. "Whole milk. Buy the one the household actually drinks."
// carries no conditional at all and does the identical thing: names the pick, then hands
// the choice back. A keyword scan misses it, so the deference phrasing is matched
// directly.
const DEFERENCE = [
  [/\bwhatever\b/i, 'whatever'],
  [/\bwhichever\b/i, 'whichever'],
  [/\bthe one (you|they|the household|your|he|she)\b/i, 'the one you/they/the household'],
  [/\bup to you\b/i, 'up to you'],
  [/\byour call\b/i, 'your call'],
  [/\bwhat works (for|best)\b/i, 'what works for'],
  [/\bactually (drinks?|eats?|uses?|cooks?)\b/i, 'what they actually drink/eat'],
];

/**
 * The hedges in a headline. Empty is the passing state.
 *
 * @returns {Array<{kind:string, detail:string}>}
 */
export function headlineHedge(headline) {
  const h = String(headline || '').trim();
  if (!h) return [];
  const hits = [];

  for (const [re, name] of FALLBACK_OUTRIGHT) {
    if (re.test(h)) hits.push({ kind: 'fallback', detail: `"${name}" states a fallback in the verdict` });
  }
  const cond = h.match(CONDITIONAL);
  const circ = h.match(CIRCUMSTANCE);
  if (cond && circ) {
    hits.push({
      kind: 'circumstance',
      detail: `"${cond[0]}" conditions the verdict on "${circ[0]}" — the shopper's circumstances, not the food`,
    });
  }
  if (QUESTION_FRAME.test(h)) {
    hits.push({ kind: 'question', detail: 'a question frames the verdict as conditional' });
  }
  for (const [re, name] of DEFERENCE) {
    const m = h.match(re);
    if (m) hits.push({ kind: 'deference', detail: `"${m[0]}" (${name}) hands the decision back to the shopper` });
  }
  return hits;
}

/* ═══════════════════════════ Accuracy: the false mechanisms ═══════════════════════════ */

// FIRMER IS NOT LOOSER WITH FACTS. Kristy's authority comes from being right, and one
// wrong claim costs more than ten soft ones. Each rule here is a claim that would make a
// TRUE position sound more convincing by resting it on something false — which is the one
// way a firmer voice can do real damage.
//
// These are not hypothetical. The accurate case against farmed salmon is strong on its
// own: a feed-driven fat profile with a far worse omega-3 to omega-6 ratio, astaxanthin
// in the ration because the flesh is otherwise gray, sea lice and their treatments, and
// antibiotic use that varies enormously by country. None of it needs propping up.

const FARMED_FISH = /\b(farmed|farm-raised|aquaculture|penned)\b/i;
const SALMON_CONTEXT = /\b(salmon|farmed fish|aquaculture)\b/i;

const MECHANISMS = [
  {
    id: 'salmon_hormones',
    // FALSE. Growth hormones are not used in commercial salmon farming anywhere. The
    // claim is a persistent myth and it is the fastest way to lose the whole argument.
    test: (t) => SALMON_CONTEXT.test(t) && /\bhormones?\b/i.test(t),
    why: 'growth hormones in farmed salmon — they are not used in commercial salmon farming, and the claim is false',
  },
  {
    id: 'salmon_omega3_amount',
    // The claim is ALWAYS the RATIO, never the amount. Farmed salmon is fatter, so a
    // serving often carries as much total omega-3 as wild or more. "Less omega-3" is
    // false and it is the easy thing to reach for.
    test: (t) =>
      FARMED_FISH.test(t) && /\b(less|lower|fewer|little|hardly any|not much|no real)\s+omega-3\b/i.test(t),
    why: 'farmed fish having less omega-3 — the claim is about the omega-3 to omega-6 RATIO, never the amount',
  },
  {
    id: 'antibiotics_flat',
    // Antibiotic use in aquaculture varies enormously by country of origin: Norwegian
    // farming runs close to zero on the back of vaccination, others run far higher. A
    // flat claim is false for the best producers and unfalsifiable for the rest.
    test: (t) =>
      /\b(full of|pumped (full )?of|loaded with|riddled with|swimming in|dosed with)\s+antibiotics\b/i.test(t),
    why: 'a flat antibiotic claim — use varies enormously by country of origin and must be framed that way',
  },
  {
    id: 'antibiotics_unframed',
    // Naming antibiotics on a farmed-fish card WITHOUT the country framing is the same
    // claim by omission. This is a required-context rule rather than a banned phrase,
    // because the defect is what the sentence leaves out.
    test: (t) =>
      FARMED_FISH.test(t) &&
      /\bantibiotic/i.test(t) &&
      !/\b(countr\w+|origin|varies|varying|vary|by producer|norway|norwegian|chile|chilean)\b/i.test(t),
    why:
      'antibiotics named on a farmed-fish card with no country framing — always "varies by country of origin", ' +
      'never a flat claim',
  },
];

/**
 * The false mechanisms on a card. Empty is the passing state.
 * @returns {Array<{id:string, why:string}>}
 */
export function falseMechanisms(card) {
  const text = [
    card?.headline,
    card?.do ?? card?.do_line,
    card?.why,
    card?.detail,
    card?.kristy_take,
    card?.tier_note,
    ...(card?.look_for || []),
    ...(card?.watch_out || []),
    ...(card?.labels_decoded || []).map((l) => `${l?.term} ${l?.meaning}`),
  ]
    .filter(Boolean)
    .join('  ');
  return MECHANISMS.filter((m) => m.test(text)).map(({ id, why }) => ({ id, why }));
}

/* ═══════════════════════════ Imperative ═══════════════════════════ */

// A `do` line is an instruction, so its first token is a verb. Detecting that properly
// needs a part-of-speech tagger; an explicit list is more honest and is inspectable in
// review. Adding a verb is a deliberate act — which is the point, because the failure
// this catches is a line that opens "Organic is generally…" and describes instead of
// instructing.
export const IMPERATIVE_VERBS = new Set([
  'ask', 'avoid', 'bring', 'buy', 'call', 'carry', 'check', 'choose', 'compare', 'count',
  'cover', 'decide', 'fill', 'find', 'flip', 'freeze', 'get', 'grab', 'hold', 'ignore',
  'keep', 'leave', 'lift', 'look', 'move', 'open', 'pass', 'pick', 'pop', 'pour', 'press',
  'pull', 'push', 'put', 'read', 'reach', 'rinse', 'rotate', 'rub', 'scan', 'scoop',
  'scrub', 'search', 'skip', 'smell', 'sort', 'spend', 'split', 'squeeze', 'start', 'stop',
  'store', 'swap', 'take', 'taste', 'tip', 'touch', 'trace', 'try', 'turn', 'walk', 'wash',
  'watch', 'weigh', 'wrap',
  // The sensory batch. Produce and the counters are judged by hand and nose, and the list
  // was rejecting the most natural verbs for it — a generated cantaloupe card opened with
  // "Sniff" and cost a full retry for being right.
  'peel', 'shake', 'sniff', 'tap', 'thump',
  // The KITCHEN batch, added with the `home` technique cards on 2026-08-02. This list was
  // built for aisle actions — read, check, look, take — and a card whose observable is at
  // the stove has a different vocabulary. Every one of these was a card that could not
  // state its own action: the baking-soda card opens "Soak", the bean card "Stir", the
  // greens card "Trim", the freezing card "Blanch", the spice card "Toast". Adding a verb
  // stays a deliberate act, which is the point of the list being explicit.
  'blanch', 'soak', 'stir', 'toast', 'trim',
]);

export const firstToken = (s) =>
  String(s || '').trim().split(/\s+/)[0].replace(/[^A-Za-z’'-]/g, '').toLowerCase();

/* ═══════════════════════════ The observable ═══════════════════════════ */

// RULING 4, the defect that recurs: when the printed word a shopper looks for sits in the
// headline, every honest `do` line restates it, and the card wastes its most valuable
// line. Detected as a distinctive term appearing in BOTH.
//
// "Distinctive" is doing real work. A headline and a `do` line about the same food will
// always share ordinary words, and flagging those would make the check useless. So a
// shared term counts only when it is specific enough to BE the observable: hyphenated
// ("soy-free", "grass-finished"), or a long-enough word that is neither grammar nor the
// name of a container, a surface, or the act of reading one.

const GRAMMAR = new Set([
  'and', 'any', 'anything', 'are', 'because', 'been', 'before', 'both', 'but', 'does',
  'every', 'for', 'from', 'has', 'have', 'into', 'its', 'means', 'more', 'most', 'much',
  'never', 'not', 'nothing', 'only', 'over', 'own', 'same', 'says', 'should', 'still',
  'than', 'that', 'the', 'their', 'them', 'then', 'there', 'they', 'this', 'through',
  'under', 'until', 'what', 'when', 'where', 'which', 'while', 'with', 'without', 'you',
  'your',
  // Rhetoric — long enough to look distinctive, but they name nothing in a store.
  'actually', 'anyway', 'always', 'entirely', 'explicitly', 'generally', 'implies',
  'instead', 'otherwise', 'really', 'simply', 'usually',
]);

// Containers, surfaces, and the act of consulting one. Two cards about the same aisle
// share these constantly and it means nothing — a `do` line has to name a package.
const NEUTRAL = new Set([
  'aisle', 'back', 'bag', 'bottle', 'box', 'bunch', 'can', 'canister', 'carton', 'case',
  'claim', 'claims', 'clamshell', 'container', 'counter', 'date', 'front', 'ingredient',
  'ingredients', 'jar', 'jug', 'label', 'line', 'list', 'lid', 'package', 'packet',
  'panel', 'piece', 'pound', 'price', 'print', 'printed', 'produce', 'seal', 'shelf',
  'side', 'sticker', 'store', 'tag', 'tub', 'wording', 'word', 'words', 'wrapper',
  // the verbs of consulting one
  'buy', 'check', 'find', 'look', 'read', 'take',
]);

const MIN_DISTINCTIVE = 6;

const termsOf = (s) =>
  new Set(
    String(s || '')
      .toLowerCase()
      .replace(/[“”‘’]/g, '')
      .match(/[a-z][a-z-]{2,}/g) || []
  );

const isDistinctive = (t) =>
  !GRAMMAR.has(t) && !NEUTRAL.has(t) && (t.includes('-') || t.length >= MIN_DISTINCTIVE);

// The terms sitting inside quotation marks — by construction, the printed word a shopper
// hunts for. This is the observable in its least ambiguous form.
//
// A quoted QUESTION is excluded: "was this previously frozen?" is something the shopper
// says out loud at the counter, not something printed on a package. Counting speech as a
// printed observable flagged a perfectly good card.
function quotedTerms(s) {
  const out = new Set();
  for (const m of String(s || '').matchAll(/[“"']([^”"']{2,60})[”"']|‘([^’]{2,60})’/g)) {
    const span = m[1] || m[2];
    if (span.trim().endsWith('?')) continue;
    for (const t of termsOf(span)) out.add(t);
  }
  return out;
}

/**
 * The distinctive terms a headline and a `do` line share. Empty is the passing state.
 *
 * TWO SIGNALS, because one alone is either too loose or too tight:
 *
 *   · A shared term that is QUOTED on either side. A quoted term IS the printed word;
 *     if the headline already handed it over, the `do` line has nothing left to add.
 *     One is enough.
 *   · TWO OR MORE shared distinctive terms, quoted or not. One shared subject noun is
 *     normal and healthy — a card about grass-fed beef says "grass-fed" twice and the
 *     `do` line still earns its place by naming the cut. Two shared terms means the line
 *     is orbiting the headline rather than adding to it.
 */
export function sharedObservables(headline, doLine) {
  const h = termsOf(headline);
  const d = termsOf(doLine);
  const shared = [...h].filter((t) => d.has(t)).filter(isDistinctive);
  if (!shared.length) return [];

  const quoted = new Set([...quotedTerms(headline), ...quotedTerms(doLine)]);
  const sharedQuoted = shared.filter((t) => quoted.has(t));

  if (sharedQuoted.length) return sharedQuoted;
  return shared.length >= 2 ? shared : [];
}

/* ═══════════════════════════ The pick ═══════════════════════════ */

// A PICK IS ONE SENTENCE ABOUT THE FOOD'S SURFACE, AND NOTHING ELSE.
//
// `kind: 'pick'` is a KB entry that carries the one line a shopper reads in the store on a
// list row that has no question card — carrots, garlic, milk. It is not a card: no
// headline, no depth, no ask, no sheet. It is never migrated to `counter_cards` and never
// served by a counter door; it travels on the row. So it clears a different bar from a
// card, and a stricter one, because nothing downstream re-reads it: no tier sentence says
// what kind of claim it is, no depth carries the evidence, no `why` explains it. The line
// has to be true on its face, which means it may only describe what a shopper can SEE,
// FEEL, SMELL or READ on the food or its label — what happens to the food, never to the
// body.
//
// THE VETO VOCABULARY IS EXPLICIT, like IMPERATIVE_VERBS, and for the same reason: a
// part-of-speech judgment about "is this sentence about the body" cannot be reviewed, and a
// list can. Matching is by word boundary, case-insensitive, base form plus `s`/`es` (a
// plural or a third person) and `ing` (the participle a claim hides in: "boosting",
// "supporting"). It does NOT reach into `ed` on purpose: "cured" and "treated" are
// processing words on the meat and produce counters ("dry-cured", "treated with wax") and
// vetoing them would cost the mechanical line the list exists to allow. The outcome nouns
// are the first net — a health claim names the thing it claims to help, and "lowers blood
// sugar" trips on `blood` and `sugar` before it ever needs `lower` — so the verb list is
// the second net, not the only one. Adding a word stays a deliberate act.
//
// KNOWN COST, accepted: the veto is vocabulary, not sense. "weight" is bodily here even
// when an author means the bulb's heft, and "lower" is vetoed even for the lower shelf.
// Write "heavy for its size" and "bottom shelf". A veto that tried to tell the senses
// apart would be a guess dressed as a rule.
//
// `fat` IS NOT ON THE LIST, deliberately. Marbling, the fat cap and "the white should be
// bright, not yellow" are the mechanical read at the meat counter, and a pick for a
// ribeye or a pork shoulder has to be able to say it. "Low-fat" as a health claim trips on
// `health` or the outcome it is attached to, not on the word `fat`.
export const MECHANICAL_VETO = {
  // The body and its outcomes. Any of these in a pick line makes the sentence a claim about
  // the shopper rather than a description of the food, and a claim needs the tier, the
  // source and the depth a pick does not carry. `health` and `immunity` are the nouns the
  // vaguest claims hang on ("for the health benefits", "for immunity").
  body: [
    'heart', 'blood', 'sugar', 'cholesterol', 'inflammation', 'immune', 'immunity', 'gut',
    'digestion', 'weight', 'cancer', 'disease', 'health', 'healthy',
  ],
  // Nutrition vocabulary. A pick may say a yolk is deep orange; it may not say why that is
  // good for you. The moment a line names a nutrient, a calorie, a sodium level or "energy"
  // it is asserting what the food delivers, which is the ingredient KB's job and the verdict
  // engine's, never a list row's. A label's own printed numbers are a scan, not a pick.
  nutrition: [
    'nutrient', 'vitamin', 'mineral', 'protein', 'fiber', 'carb', 'calorie', 'sodium', 'energy',
    'antioxidant', 'detox', 'toxin',
  ],
  // The no-treatment verbs, both directions (non-negotiable #3 is symmetric): a food that
  // treats, cures, prevents, heals, lowers, boosts, fights, protects or supports anything,
  // and a food that CAUSES anything. Kristy is a coach, not a doctor, and a list row is the
  // last place in the app anyone would defer to one.
  treatment: ['treat', 'cure', 'prevent', 'heal', 'lower', 'boost', 'cause', 'fight', 'protect', 'support'],
};

const VETO_WORDS = Object.values(MECHANICAL_VETO).flat();
const VETO_RE = new RegExp(`\\b(${VETO_WORDS.join('|')})(s|es|ing)?\\b`, 'i');

/** The first vetoed word in a line, or null. */
export function mechanicalVeto(line) {
  const m = String(line || '').match(VETO_RE);
  return m ? m[0] : null;
}

// The line's word bar. A card's do line is 14; a pick line has no headline above it to
// share the work with, so it gets two more and no more — past this it is a paragraph a
// shopper reads with one hand while holding the thing it describes.
export const MAX_PICK_WORDS = 16;
// The avoid line under it: one label term to steer clear of, so fewer words still.
export const MAX_PICK_AVOID_WORDS = 12;

// A pick is a food, so it files under a counter. `label_terms` is a reference section, the
// same exclusion the list matcher applies at attach (NON_AISLE_SECTIONS in listMatch.js): a
// pick filed there could never reach a row and would be dead on arrival.
const NON_AISLE_SECTION = 'label_terms';

// Fields a pick may not carry. A pick with a headline or a depth field is a card that has
// dodged the card's bar by declaring itself something else — and a field on a pick that no
// surface renders is a claim nobody reviews. The list is every authored card field, plus
// the paid boundary's own list so a field added to the depth is forbidden here without a
// second edit. `sources` is the exception: it is a depth field on a card because it is
// PAID there, and it is REQUIRED on a pick because it is the only thing that separates an
// authored line from a remembered one. Nothing on a pick is served, so paid/free does not
// apply to it.
export const PICK_FORBIDDEN_FIELDS = new Set([
  'family', 'delta',
  'asked_as', 'headline', 'why', 'tier_note', 'look_for', 'watch_out', 'detail',
  'kristy_take', 'labels_decoded', 'cart_pick', 'short_answer', 'buying_tips', 'question',
  'evidence_tier', 'instead', 'card_why', 'eyebrow_short', 'pick_steps', 'science', 'vetted_brands',
  ...DEPTH_FIELDS.filter((f) => f !== 'sources'),
]);

// Bare noun: lowercase, letters, spaces and hyphens, at most three words. An alias is
// matched by whole-phrase containment against what a shopper TYPES on a list, and a list
// says "carrots", never "how do I pick carrots".
const MAX_PICK_ALIAS_WORDS = 3;
const BARE_NOUN = /^[a-z][a-z\s-]*$/;

// The number pair, by a simple suffix relation and nothing cleverer: `s`, `es`, or `y` to
// `ies`. Not a stemmer. A shopper writes "carrots" and "carrot" both, and "cherries" and
// "cherry" both, and each has to hit; a stemmer would admit pairs no shopper types.
const PLURALS_OF = (a) => [
  `${a}s`,
  `${a}es`,
  a.endsWith('y') ? `${a.slice(0, -1)}ies` : null,
].filter(Boolean);

// Words that describe a food without naming one. A pick alias made only of these ("frozen",
// "organic") is a subject-less alias: the matcher walks aliases by containment, so it would
// attach the pick to any row carrying the word. Explicit list, widened deliberately.
const MODIFIER_WORDS = new Set([
  'frozen', 'canned', 'tinned', 'dried', 'dry', 'fresh',
  'organic', 'raw', 'whole', 'wild', 'farmed', 'pasteurized', 'unpasteurized',
]);
const onlyModifiers = (a) => a.split(/[\s-]+/).filter(Boolean).every((w) => MODIFIER_WORDS.has(w));

const hasUrl = (s) => /https?:\/\/\S+/.test(String(s || ''));

/**
 * Lint one pick entry. Empty is the passing state.
 * @returns {Array<{code:string, detail:string}>}
 */
// Zero first person (VOICE_SPEC). `I` is case-sensitive so "i" inside nothing trips;
// `us` is lowercase-only so a country of origin ("US grown") does not read as a pronoun.
const hasFirstPerson = (line) =>
  /\bI\b/.test(line) || /\b(me|my|mine|we|our|ours)\b/i.test(line) || /\bus\b/.test(line);

// The string bar every sentence on a pick clears. `code` prefixes the finding so a
// decision failure and an avoid failure read apart; the rules are the same.
function lintPickSentence(line, max, code, fail) {
  // Exactly one sentence, closed with a period. Two sentences is a card's summary; a
  // fragment is a label.
  const terminals = (line.match(/[.!?](?=\s|$)/g) || []).length;
  if (terminals !== 1 || !line.endsWith('.')) {
    fail(`${code}_NOT_ONE_SENTENCE`, `exactly one sentence ending in a period: "${line}"`);
  }
  if (/\?/.test(line)) fail(`${code}_QUESTION`, `a pick states, it never asks: "${line}"`);
  if (words(line) > max) {
    fail(`${code}_TOO_LONG`, `${words(line)}w > ${max}: ${line}`);
  }
  if (hasFirstPerson(line)) {
    fail(`${code}_FIRST_PERSON`, `no I/me/my/we/our on any line Kristy speaks: "${line}"`);
  }
  if (/—/.test(line)) fail(`${code}_EM_DASH`, `no em-dash asides: "${line}"`);
  // No digits. A number is a measurement, and a measurement is a claim with a source a
  // list row cannot show. "Heavy for its size", never "over 200g".
  if (/\d/.test(line)) fail(`${code}_DIGIT`, `no digits on a pick line: "${line}"`);
  const vetoed = mechanicalVeto(line);
  if (vetoed) {
    fail(
      `${code}_NOT_MECHANICAL`,
      `"${vetoed}" is about the body, not the food. A pick describes surface, weight, smell, ` +
        `color, firmness, date or a label word — what happens to the food, never to the shopper: "${line}"`
    );
  }
  // Same house copy as every other line.
  const brit = britishSpellings(line);
  if (brit.length) fail('COPY_BRITISH', `British spelling: ${brit.map((w) => `"${w}"`).join(', ')} — the corpus is American`);
  if (STRAIGHT_QUOTE.test(line)) fail('COPY_STRAIGHT_QUOTE', `a straight quote or apostrophe in: "${line}" — the corpus uses “ ” and ’`);
}

export function lintPick(entry) {
  const out = [];
  const fail = (code, detail) => out.push({ code, detail });
  const e = entry || {};

  // ── Required ──
  for (const f of ['id', 'title', 'category', 'decision']) {
    if (!String(e[f] || '').trim()) fail('PICK_FIELD_MISSING', `a pick needs ${f}`);
  }

  // ── Forbidden ──
  for (const f of Object.keys(e)) {
    if (PICK_FORBIDDEN_FIELDS.has(f)) {
      fail('PICK_FIELD_FORBIDDEN', `"${f}" is a card field — a pick is one sentence, not a card`);
    }
  }

  // ── The food, bare ──
  const title = String(e.title || '').trim();
  if (title && (words(title) > 4 || /[.!?,;:]/.test(title))) {
    fail('PICK_TITLE_NOT_BARE', `the title is the food, bare: "${title}"`);
  }

  // ── Filed under a counter ──
  const category = String(e.category || '').trim();
  if (category) {
    const section = sectionForCategory(category);
    if (!section) fail('PICK_CATEGORY_UNSECTIONED', `"${category}" maps to no counter section`);
    else if (section === NON_AISLE_SECTION) {
      fail('PICK_CATEGORY_NON_AISLE', `"${category}" files under ${section}, which no list row is ever sorted into`);
    }
  }

  // ── Aliases: bare nouns, both numbers ──
  const aliases = Array.isArray(e.aliases) ? e.aliases.map((a) => String(a || '').trim()).filter(Boolean) : [];
  if (aliases.length < 2) {
    fail('PICK_ALIASES_TOO_FEW', `a pick needs at least 2 bare-noun aliases; got ${aliases.length}`);
  }
  const notBare = aliases.filter((a) => !BARE_NOUN.test(a) || words(a) > MAX_PICK_ALIAS_WORDS);
  if (notBare.length) {
    fail(
      'PICK_ALIAS_NOT_BARE',
      `an alias is what a shopper types on a list — lowercase, ≤${MAX_PICK_ALIAS_WORDS} words: ${notBare.map((a) => `"${a}"`).join(', ')}`
    );
  }
  // A state-bearing pick ("Frozen peas") is about the frozen thing. `stateContradicts` is
  // silent when the ROW names no state, so a bare `peas` alias here would attach the frozen
  // line to a fresh row. Every alias carries the state, or the pick does not ship.
  if (title && statesIn(title).size) {
    const stateless = aliases.filter((a) => !statesIn(a).size);
    if (stateless.length) {
      fail(
        'PICK_ALIAS_DROPS_STATE',
        `the title names a state, so every alias must too: ${stateless.map((a) => `"${a}"`).join(', ')}`
      );
    }
  }
  const subjectless = aliases.filter(onlyModifiers);
  if (subjectless.length) {
    fail(
      'PICK_ALIAS_NO_SUBJECT',
      `an alias must name a food, not only describe one: ${subjectless.map((a) => `"${a}"`).join(', ')}`
    );
  }
  const set = new Set(aliases);
  const paired = aliases.some((a) => PLURALS_OF(a).some((p) => set.has(p)));
  if (aliases.length && !paired) {
    fail(
      'PICK_ALIASES_NO_NUMBER_PAIR',
      'aliases must carry a singular AND its plural (s / es / y→ies) — a list says "carrot" and "carrots" both'
    );
  }

  // ── The line ──
  const line = String(e.decision || '').trim();
  if (line) lintPickSentence(line, MAX_PICK_WORDS, 'PICK_LINE', fail);

  // ── The avoid line (optional) ──
  // What to steer clear of on the row, under the pick line. Same sentence bar as the pick
  // line, shorter: it rides under a line that already did the choosing. Absent, never empty.
  if ('avoid' in e) {
    const avoid = typeof e.avoid === 'string' ? e.avoid.trim() : '';
    if (!avoid) fail('PICK_AVOID_EMPTY', 'avoid is a non-empty string, or absent');
    else lintPickSentence(avoid, MAX_PICK_AVOID_WORDS, 'PICK_AVOID', fail);
  }

  // ── Sources, each fetchable ──
  // A URL is the bar because a URL can be fetched, and "every source gets fetched before it
  // ships" is the rule. A source named from memory has no URL to give.
  const sources = Array.isArray(e.sources) ? e.sources : [];
  if (!sources.length) fail('PICK_SOURCES_MISSING', 'a pick needs at least one source, with a URL');
  const noUrl = sources.filter((s) => !(hasUrl(s) || hasUrl(s?.url)));
  if (noUrl.length) {
    fail('PICK_SOURCE_NO_URL', `every pick source carries a URL it was fetched from; ${noUrl.length} of ${sources.length} do not`);
  }

  return out;
}

/* ═══════════════════════════ Per-card ═══════════════════════════ */

const FAMILY_ID = /^fam_[a-z0-9]+(?:_[a-z0-9]+)*$/;
const textValue = (v) => typeof v === 'string' && Boolean(v.trim());

/** Metadata checks apply to raw KB entries as well as projected cards. */
export function lintFamilyMetadata(entry) {
  const out = [];
  const fail = (code, detail) => out.push({ code, detail });
  if (entry.family != null && (typeof entry.family !== 'string' || !FAMILY_ID.test(entry.family))) {
    fail('FAMILY_INVALID', 'family must be a fam_* ID');
  }
  if (entry.delta != null) {
    if (!textValue(entry.delta)) fail('DELTA_INVALID', 'delta must be a nonempty string');
    else if (entry.delta.length > 400) fail('DELTA_TOO_LONG', 'delta must be at most 400 characters');
    if (!entry.family) fail('DELTA_WITHOUT_FAMILY', 'delta requires a family reference');
  }
  return out;
}

/** Validate against raw entries: a projected item cannot establish a family exists. */
export function lintFamilyReferences(entries) {
  const byId = new Map(entries.map((e) => [e.id, e]));
  return entries.flatMap((entry) => {
    const out = lintFamilyMetadata(entry);
    if (entry.family != null && typeof entry.family === 'string') {
      const target = byId.get(entry.family);
      if (!target) out.push({ code: 'FAMILY_DANGLING', detail: `missing family ${entry.family}` });
      else if (target.kind !== 'family') out.push({ code: 'FAMILY_WRONG_KIND', detail: `${entry.family} is not a family` });
      else if (typeof entry.delta === 'string' && typeof target.decision === 'string') {
        const norm = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
        const d = norm(entry.delta), r = norm(target.decision);
        if (r && (d === r || d.includes(r))) out.push({ code: 'DELTA_RESTATES_FAMILY', detail: 'delta repeats the family rule' });
      }
    }
    return out.map((v) => ({ ...v, id: entry.id }));
  });
}

const PRICE_TALK = /[$€£]\s?\d|\b(price[sd]?|cheap(er)?|costs?|dollars?)\b/i;

/* ═══════════════════════════ The shop deck ═══════════════════════════ */
// One full-screen shop-mode page per aisle, family or card: a one-line grab, then labelled
// blocks of {mark, lead, sub?, src} rows. Every row traces to a source on the entry (cards,
// families) or on the deck itself (aisles carry none of their own).
export const DECK_LABELS = Object.freeze(['Look for', 'Watch for', 'Even better', 'Can’t find those?', 'Can’t find it?', 'Can’t find organic?']);
export const DECK_MARKS = Object.freeze(['yes', 'no', 'note']);
export const MAX_DECK_GRAB_WORDS = 24; // [PLACEHOLDER] until S0 reports the v29 maxima
export const MAX_DECK_LEAD_WORDS = 14; // [PLACEHOLDER]
export const MAX_DECK_SUB_WORDS = 30; // [PLACEHOLDER]
const MAX_DECK_BLOCKS = 4; // [PLACEHOLDER]
const MAX_DECK_ROWS = 6; // [PLACEHOLDER]

/** Lint an entry's `deck`. Empty is the passing state; no deck lints clean. */
export function lintDeck(entry) {
  const deck = entry?.deck;
  if (deck == null) return [];
  const out = [];
  const fail = (code, detail) => out.push({ code, detail, id: entry.id });
  if (typeof deck !== 'object') return (fail('DECK_SHAPE', 'deck must be an object'), out);
  const lines = []; // [text, max words, where]
  if (textValue(deck.grab)) lines.push([deck.grab, MAX_DECK_GRAB_WORDS, 'grab']);
  else fail('DECK_SHAPE', 'deck needs a nonempty grab');
  // The grab is one glance line; a semicolon splits it into two thoughts.
  if (textValue(deck.grab) && deck.grab.includes(';')) fail('DECK_GRAB_SEMICOLON', `grab: no semicolons: "${deck.grab}"`);
  const blocks = Array.isArray(deck.blocks) ? deck.blocks : [];
  if (blocks.length < 1 || blocks.length > MAX_DECK_BLOCKS) fail('DECK_SHAPE', `deck needs 1–${MAX_DECK_BLOCKS} blocks`);
  const urls = new Set([...(Array.isArray(entry.sources) ? entry.sources : []), ...(Array.isArray(deck.sources) ? deck.sources : [])]
    .map((s) => s?.url).filter(Boolean));
  blocks.forEach((block, b) => {
    if (!block || typeof block !== 'object') return fail('DECK_SHAPE', `block ${b} must be an object`);
    if (!textValue(block.label)) fail('DECK_SHAPE', `block ${b} needs a label`);
    else if (!DECK_LABELS.includes(block.label)) fail('DECK_LABEL', `unknown block label "${block.label}"`);
    const rows = Array.isArray(block.rows) ? block.rows : [];
    if (rows.length < 1 || rows.length > MAX_DECK_ROWS) fail('DECK_SHAPE', `block ${b} needs 1–${MAX_DECK_ROWS} rows`);
    rows.forEach((row, r) => {
      const at = `block ${b} row ${r}`;
      if (!row || typeof row !== 'object') return fail('DECK_SHAPE', `${at} must be an object`);
      if (textValue(row.lead)) lines.push([row.lead, MAX_DECK_LEAD_WORDS, `${at} lead`]);
      else fail('DECK_SHAPE', `${at} needs a lead`);
      if (row.sub != null) {
        if (textValue(row.sub)) lines.push([row.sub, MAX_DECK_SUB_WORDS, `${at} sub`]);
        else fail('DECK_SHAPE', `${at} sub must be nonempty text when present`);
      }
      if (!DECK_MARKS.includes(row.mark)) fail('DECK_MARK', `${at} mark "${row.mark}" is not one of ${DECK_MARKS.join('/')}`);
      if (!urls.has(row.src)) fail('DECK_SOURCE_UNRESOLVED', `${at} src "${row.src ?? ''}" matches no entry or deck source`);
    });
  });
  for (const [line, max, where] of lines) {
    if (words(line) > max) fail('DECK_TOO_LONG', `${where}: ${words(line)}w > ${max}: ${line}`);
    if (hasFirstPerson(line)) fail('DECK_FIRST_PERSON', `${where}: no I/me/my/we/our: "${line}"`);
    if (line.includes('—')) fail('DECK_EM_DASH', `${where}: no em-dash asides: "${line}"`);
    if (STRAIGHT_QUOTE.test(line)) fail('DECK_STRAIGHT_QUOTE', `${where}: the corpus uses “ ” and ’: "${line}"`);
    if (PRICE_TALK.test(line)) fail('DECK_PRICE', `${where}: no price talk: "${line}"`);
  }
  for (const v of claimLockViolations({ look_for: lines.map(([t]) => t), detail: '' })) out.push({ ...v, id: entry.id });
  return out;
}

function lintNavigation(entry, kind) {
  const out = [];
  const fail = (code, detail) => out.push({ code, detail });
  const prefix = kind.toUpperCase();
  for (const field of ['id', 'title', 'category', 'decision']) {
    if (!textValue(entry[field])) fail(`${prefix}_FIELD_MISSING`, `${kind} needs ${field}`);
  }
  if (entry.kind !== kind) fail('KIND_INVALID', `expected ${kind}`);
  if (!AISLE_IDS.includes(entry.category)) fail(`${prefix}_SECTION_INVALID`, 'category must be a supported aisle ID');
  if (kind === 'family' && !FAMILY_ID.test(entry.id || '')) fail('FAMILY_ID_INVALID', 'family IDs start with fam_');
  if (kind === 'aisle' && (entry.id !== entry.category || !AISLE_IDS.includes(entry.id))) {
    fail('AISLE_ID_INVALID', 'aisle id and category must be the same supported aisle ID');
  }
  for (const field of ['aliases', 'asked_as', 'family', 'delta']) {
    if (Object.hasOwn(entry, field)) fail(`${prefix}_FIELD_FORBIDDEN`, `${kind} cannot carry ${field}`);
  }
  for (const field of ['why', 'science', 'season_storage']) {
    if (Object.hasOwn(entry, field) && typeof entry[field] !== 'string') {
      fail(`${prefix}_DEPTH_INVALID`, `${field} must be text`);
    }
  }
  for (const field of ['buying_tips', 'watch_out', 'shopper_questions', 'pick_steps']) {
    if (Object.hasOwn(entry, field) && (!Array.isArray(entry[field]) || !entry[field].every(textValue))) {
      fail(`${prefix}_DEPTH_INVALID`, `${field} must be an array of nonempty strings`);
    }
  }
  if (Array.isArray(entry.buying_tips) && entry.buying_tips.some((s) => typeof s === 'string' && s.length > 140)) {
    fail(`${prefix}_TIP_TOO_LONG`, 'buying tips must be at most 140 characters');
  }
  if (kind === 'aisle' && (!Array.isArray(entry.buying_tips) || entry.buying_tips.length < 3 || entry.buying_tips.length > 5)) {
    fail('AISLE_CHECKS_INVALID', 'aisle briefing needs 3–5 buying tips');
  }
  const copy = ['title', 'decision', 'why', 'season_storage', 'buying_tips', 'watch_out', 'shopper_questions'].flatMap((f) => stringsIn(entry[f]))
    // Food-processing senses, not condition claims: curing a ham, soaking corn, shielding from crushing.
    .map((t) => t.replace(/\b(un)?cur(ed|ing)\b|\bsalt cures?\b|\bcurers?\b|(?<=\b(?:simple|undisclosed|disclosed|salmon|same|species,|the|a|and|roe) )cures?\b/gi, 'salted').replace(/\btreats corn\b/gi, 'soaks corn').replace(/\bprotect from crushing/gi, 'keep clear of crushing'));
  for (const v of claimLockViolations({ look_for: copy, detail: '' })) out.push(v);
  if (copy.some((t) => PRICE_TALK.test(t))) fail(`${prefix}_PRICE`, 'no price talk');
  if (Object.hasOwn(entry, 'sources') && (!Array.isArray(entry.sources) || !entry.sources.every((s) =>
    s && typeof s === 'object' && textValue(s.name) && typeof s.url === 'string' && /^https?:\/\/\S+$/.test(s.url)))) {
    fail(`${prefix}_SOURCES_INVALID`, 'sources must be {name,url} objects with HTTP(S) URLs');
  }
  if (entry.deck != null) out.push(...lintDeck(entry));
  return out;
}

export function lintFamily(entry) { return lintNavigation(entry, 'family'); }
export function lintAisle(entry) { return lintNavigation(entry, 'aisle'); }

/** Lint a projected card or a raw pick/family/aisle entry. */
export function lintCard(card) {
  // A pick is not a card and clears a different bar. Branching here rather than at the
  // call site means the generation path, the corpus tests and any future door all reach
  // the pick rules through the one function they already call.
  if (card?.kind === 'pick') return lintPick(card);
  if (card?.kind === 'family') return lintFamily(card);
  if (card?.kind === 'aisle') return lintAisle(card);
  if (card && !isQuestionEntry(card, { projected: !card.id })) {
    return [{ code: 'KIND_INVALID', detail: `unsupported kind ${card.kind}` }];
  }

  const out = lintFamilyMetadata(card || {});
  const fail = (code, detail) => out.push({ code, detail });
  out.push(...lintDeck(card));

  const headline = String(card?.headline || '').trim();
  const doLine = String(card?.do ?? card?.do_line ?? '').trim();

  if (!headline) fail('HEADLINE_MISSING', 'the card has no verdict');
  else if (words(headline) > MAX_HEADLINE_WORDS) {
    fail('HEADLINE_TOO_LONG', `${words(headline)}w > ${MAX_HEADLINE_WORDS}: ${headline}`);
  }

  // ONE VERDICT PER HEADLINE. The fallback belongs in look_for or watch_out.
  for (const h of headlineHedge(headline)) {
    fail('HEADLINE_HEDGED', `${h.detail}. State the standard undiluted; move the fallback to watch_out`);
  }

  // Accuracy outranks firmness. A claim that needs a false mechanism is a wrong claim.
  for (const m of falseMechanisms(card)) {
    fail('CLAIM_FALSE_MECHANISM', m.why);
  }

  if (!doLine) {
    fail('DO_MISSING', 'the card has no physical action');
  } else {
    if (words(doLine) > MAX_DO_WORDS) {
      fail('DO_TOO_LONG', `${words(doLine)}w > ${MAX_DO_WORDS}: ${doLine}`);
    }
    const verb = firstToken(doLine);
    if (!IMPERATIVE_VERBS.has(verb)) {
      fail('DO_NOT_IMPERATIVE', `opens with "${verb}", which is not a known imperative verb`);
    }
  }

  // A GENERATED card must carry aliases, because aliases are the only way it can ever be
  // RETRIEVED again. The deterministic matcher scores alias phrases; a card with none
  // scores zero against every future question, so the next shopper asking the identical
  // thing regenerates it. That is not a cosmetic gap — it is an unbounded spend loop and
  // a corpus that forks into near-duplicates of the same answer.
  if (card?.source === 'generated') {
    const aliases = Array.isArray(card.aliases) ? card.aliases.filter((a) => String(a || '').trim()) : [];
    if (aliases.length < 2) {
      fail(
        'ALIASES_MISSING',
        `a generated card needs at least 2 aliases to be findable again; got ${aliases.length}`
      );
    }

    // AN ALIAS HAS TO BE SHORT, and this is not a style rule. The matcher looks for each
    // alias as a run of words INSIDE the question, so a full sentence never matches
    // anything: "how to tell if a cantaloupe is ripe" is not contained in "how do I pick a
    // good cantaloupe". The first generated card shipped six aliases, every one of them a
    // sentence, and it regenerated on every ask because none could ever hit.
    const longOnes = aliases.filter((a) => words(a) > MAX_ALIAS_WORDS);
    if (longOnes.length) {
      fail(
        'ALIASES_TOO_LONG',
        `an alias is matched as a phrase inside a question, so it must be short. Over ${MAX_ALIAS_WORDS} words: ${longOnes.map((a) => `"${a}"`).join(', ')}`
      );
    }
    if (!aliases.some((a) => words(a) <= 2)) {
      fail(
        'ALIASES_NO_SHORT_FORM',
        'at least one alias must be one or two words — usually the bare subject noun, which is the most likely hit'
      );
    }
  }

  // Copy hygiene, across every readable field. A card is one voice, so a British spelling
  // in watch_out is the same defect as one in the headline.
  const copy = [
    headline,
    doLine,
    card?.why,
    card?.tier_note,
    card?.topic,
    card?.eyebrow,
    card?.cta_item,
    card?.detail,
    card?.kristy_take,
    ...(card?.look_for || []),
    ...(card?.watch_out || []),
  ]
    .filter(Boolean)
    .map(String);

  const brit = [...new Set(copy.flatMap(britishSpellings))];
  if (brit.length) {
    fail('COPY_BRITISH', `British spelling: ${brit.map((w) => `"${w}"`).join(', ')} — the corpus is American`);
  }
  const straight = copy.filter((t) => STRAIGHT_QUOTE.test(t));
  if (straight.length) {
    fail(
      'COPY_STRAIGHT_QUOTE',
      `a straight quote or apostrophe in: "${straight[0].slice(0, 60)}…" — the corpus uses “ ” and ’`
    );
  }

  const tierNote = String(card?.tier_note || '').trim();
  if (!tierNote) {
    fail('TIER_NOTE_MISSING', 'the tier has no sentence carrying it on the free surface');
  } else if (echoesRubric(tierNote)) {
    fail(
      'TIER_NOTE_IS_RUBRIC',
      `the tier note repeats the rubric's definition instead of saying why THIS call carries this tier — "${tierNote.slice(0, 70)}…"`
    );
  }

  /* THE NOTE MAY NOT POINT AT THE TIER, because there is nothing to point at. The chip that
     named it was removed on 2026-08-04 (a classification rendered as a badge labels nothing),
     and `tier_note` took over its job on the free summary. Four curated cards — raw_milk,
     raw_kefir, raw_aged_cheese, sprouts_raw — shared one sentence reading "This tier is
     Kristy's sourcing standard", which the moment the chip went became a definite reference
     to a thing no longer on screen. Exactly the referent-less problem the chip had, inverted.

     They also slipped `TIER_NOTE_IS_RUBRIC`: near-paraphrases of the rubric rather than the
     rubric itself, and that check only catches the literal text. This one is structural. */
  if (tierNote && /\b(this|the)\s+tier\b/i.test(tierNote)) {
    fail(
      'TIER_NOTE_SELF_REFERENCE',
      `the tier note says "${tierNote.match(/\b(?:this|the)\s+tier\b/i)[0]}" — nothing on the ` +
        'card names the tier any more, so the phrase points at nothing. Say what the claim ' +
        'IS about this food instead.'
    );
  }

  // The do line a shopper reads is doLines.json's, not the card's own; a card with no entry
  // there (a generated one) renders its own and is skipped.
  const shownDo = doLines[card?.id ?? card?.slug];
  if (tierNote && shownDo && !TIER_NOTE_ORPHANED_PENDING.has(card?.id ?? card?.slug) && tierNoteOrphaned(card, shownDo)) {
    fail(
      'TIER_NOTE_ORPHANED',
      `${card?.id ?? card?.slug}: the tier note was written against the old decision and shares ` +
        `no content word with the do line it sits under — "${shownDo}". Rewrite it to say ` +
        'what kind of claim THAT line is.'
    );
  }

  /* ═══════ `instead` — the free redirect, and the ways it goes wrong ═══════

     THE FIELD EXISTS BECAUSE THE REDIRECT WAS PAID. It lived in `watch_out`, so the shopper
     who could not afford the standard was the one who could not read what to buy instead.
     Moving it free fixes that and opens two new failure modes, both of which this catches,
     because a dedicated field is the likeliest place for each of them to appear.

     ⚠️ ONE: IT NAMES A LESSER VERSION OF THE SAME THING. That is the defect the field was
     built to end — "if it is farmed or nothing, buy the farmed" lowers the bar rather than
     redirecting, and by the salmon card's own argument farmed Atlantic is a different
     product. An `instead` names a DIFFERENT thing: sardines, canned wild, mackerel.
     Detected structurally rather than by vocabulary: if the redirect leads with a hedge, or
     repeats the subject the headline already rejected, it is not an instead.

     ⚠️ TWO: IT READS AS CO-EQUAL. VOICE_SPEC names this as the way the rule breaks from the
     other end — the moment the second-best sounds like an equal option, the card has two
     verdicts again and "one verdict per headline" is broken one field down. */
  const instead = String(card?.instead || '').trim();
  if (instead) {
    if (words(instead) > MAX_INSTEAD_WORDS) {
      fail('INSTEAD_TOO_LONG', `${words(instead)}w > ${MAX_INSTEAD_WORDS}: the redirect is one sentence, not a second card`);
    }

    // A conditional opening is the hedge relocated. "If it is farmed or nothing…" is the
    // shape; the redirect states what to buy, it does not negotiate about whether to.
    // The ladder opener "If you can't get raw: …" (Devon, 2026-10-16) names the best, not the
    // shopper's circumstances, so it is stripped before the check; what follows still answers to it.
    // The exemption holds only while the named best is a food: "raw when in a hurry" is the hedge back in the opener.
    const ladder = instead.match(LADDER_OPENER);
    const redirect =
      ladder && !CONDITIONAL.test(ladder[1]) && !CIRCUMSTANCE.test(ladder[1]) ? instead.slice(ladder[0].length) : instead;
    if (CONDITIONAL.test(redirect.split(/[.,;]/)[0] || '')) {
      fail(
        'INSTEAD_HEDGED',
        `the redirect opens on a condition — "${instead.slice(0, 60)}…". Name what to buy instead; ` +
          'the condition ("when the standard is not there") is what the field already means.'
      );
    }

    // CO-EQUAL LANGUAGE. "just as good", "either works", "equally" — each makes the fallback
    // a second verdict, which is the failure VOICE_SPEC warns about by name.
    if (CO_EQUAL.test(instead)) {
      fail(
        'INSTEAD_CO_EQUAL',
        `"${instead.match(CO_EQUAL)[0]}" makes the redirect an equal option. The headline is the ` +
          'answer; this is what to do when the answer is not there.'
      );
    }

    /* ⚠️ THE REDIRECT MAY NOT BE THE THING THE HEADLINE JUST REFUSED. This is the structural
       version of "a different thing, not a lesser version". The salmon headline rejects
       "farmed"; a redirect containing "farmed" is the card disagreeing with itself one field
       apart — which VOICE_SPEC states as the test for whether a fallback clears the floor.
       Compared on DISTINCTIVE words only, so "salmon" appearing in both is fine and
       "farmed" in both is not. */
    const refused = refusedTerms(headline);
    const echoed = refused.filter((t) => new RegExp(`\\b${t}\\b`, 'i').test(instead));
    if (echoed.length) {
      fail(
        'INSTEAD_ECHOES_REFUSED',
        `the redirect names ${echoed.map((t) => `"${t}"`).join(', ')}, which the headline rejects. ` +
          'That is a lesser version of the same thing, not an instead.'
      );
    }
  }

  if (headline && doLine) {
    const shared = sharedObservables(headline, doLine);
    if (shared.length) {
      fail(
        'OBSERVABLE_IN_BOTH',
        `${shared.map((t) => `"${t}"`).join(', ')} appears in the headline AND the do line — ` +
          'the headline keeps the verdict, the observable moves down'
      );
    }
  }

  // K13: the aisle-readability bar (VOICE_SPEC "Readable in the aisle") is fail-level for every card.
  for (const f of readability(card)) fail(f.code, f.field ? `${f.field}: ${f.detail}` : f.detail);
  return out;
}

/* ═══════════════════════════ Corpus-level ═══════════════════════════ */

// An em-dash-then-justification clause is a good shape. Half the corpus wearing it is not:
// eighty cards that all sound alike read as generated even when each line is correct. The
// ceiling is the share the 2026-07-31 sweep landed at (20%) plus room to breathe, so
// ordinary authoring does not trip it and a slide back toward a monoculture does.
export const MAX_EMDASH_SHARE = 0.28;

export const hasEmDashJustification = (doLine) => /—/.test(String(doLine || ''));

// The closing construction: whatever follows the last clause break. "— that percentage is
// water" and "— that percentage is brine" are the same line wearing two nouns.
//
// A line with NO clause break has no closing construction, and returns nothing. This
// matters: comparing whole lines instead flagged every pair of cards that talked about
// the same food, because two meat cards naturally share "ground beef" and "chuck". That
// is shared subject matter, not a repeated construction.
//
// Grammar words are KEPT. The defect is a repeated frame — "that percentage is ___" — and
// the frame is made of exactly the words a content-only bag would throw away.
export function closingConstruction(doLine) {
  const s = String(doLine || '').trim();
  if (!/[—:;]|\.\s+\S/.test(s)) return [];
  const tail = s.split(/[—:;]|\.\s+/).pop() || '';
  return tail.toLowerCase().match(/[a-z][a-z-]+/g) || [];
}

// Two closings collide when they OPEN the same way — the shared frame, not the shared
// vocabulary. "that percentage is water" / "that percentage is brine" share three leading
// tokens and differ only in the final noun.
const MIN_SHARED_PREFIX = 2;

export function sharedPrefix(a, b) {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return a.slice(0, i);
}

// A prefix of pure grammar ("it should", "and it is") is not a construction anybody
// notices; it has to carry at least one word with content in it.
const isConstruction = (prefix) =>
  prefix.length >= MIN_SHARED_PREFIX &&
  prefix.some((t) => !GRAMMAR.has(t) && !NEUTRAL.has(t) && t.length >= 3);

// ponytail: widen this scope with each warmth batch; delete the scope when every section is converted.
const WARMTH_PILOT_CATEGORIES = new Set(['beef', 'poultry', 'poultry_eggs', 'meat_counter', 'pork', 'produce']);
const WARMTH_PILOT_IDS = new Set([
  'sandwich_bread', 'sourdough', 'bagels', 'tortillas', 'sprouted_grain_bread',
  'gluten_free_bread', 'bread_aisle',
]);
const WARMTH_CATEGORY_BY_ID = new Map(perimeterKb.entries.map((e) => [e.id, e.category]));

/** Accept authored entries and projected cards, whose decision is named headline. */
export function isWarmthPilot(card) {
  const id = card?.id ?? card?.slug;
  return WARMTH_PILOT_IDS.has(id) ||
    (WARMTH_PILOT_CATEGORIES.has(card?.category ?? WARMTH_CATEGORY_BY_ID.get(id)) &&
      Boolean(card?.decision ?? card?.headline));
}

export function lintOpenerRepetition(cards) {
  const out = [];
  const pilot = (cards || []).filter(isWarmthPilot);
  for (const field of ['decision', 'why', 'kristy_take']) {
    const holders = new Map();
    for (const card of pilot) {
      const text = field === 'decision' ? card.decision ?? card.headline : card[field];
      const tokens = String(text || '').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').trim().split(/\s+/);
      if (tokens.length < 3) continue;
      const opener = tokens.slice(0, 3).join(' ');
      if (!holders.has(opener)) holders.set(opener, new Set());
      holders.get(opener).add(card.id ?? card.slug ?? card);
    }
    for (const [opener, ids] of holders) {
      if (ids.size > 3) out.push({ code: 'OPENER_REPEATED', field, opener, ids: [...ids],
        detail: `${ids.size} PILOT cards share the ${field} opener “${opener}”` });
    }
  }
  return out;
}

/**
 * Lint a whole corpus.
 *
 * PROXIMITY RULE: duplication is scored WITHIN a section and never across one. Sections
 * are aisles — nobody reads a label-terms card and a seafood card in the same breath, so
 * a shared construction between them is not repetition anybody can perceive. Scoring it
 * globally produces rewrites that make individual lines worse in exchange for a variety no
 * shopper experiences.
 *
 * @returns {{violations:Array, report:{verbs:Array, emDashShare:number, total:number}}}
 */
export function lintCorpus(cards) {
  cards = (cards || []).filter((c) => isQuestionEntry(c, { projected: !c?.id }));
  const violations = lintOpenerRepetition(cards);
  const list = (cards || []).filter(Boolean);
  const doOf = (c) => String(c?.do ?? c?.do_line ?? '').trim();

  // ── em-dash share ──
  const withEmDash = list.filter((c) => hasEmDashJustification(doOf(c)));
  const share = list.length ? withEmDash.length / list.length : 0;
  if (share > MAX_EMDASH_SHARE) {
    violations.push({
      code: 'EMDASH_SHARE',
      detail:
        `${withEmDash.length}/${list.length} do lines (${Math.round(share * 100)}%) use the ` +
        `em-dash-then-justification shape, over the ${Math.round(MAX_EMDASH_SHARE * 100)}% ceiling`,
    });
  }

  // ── within-section closing duplication ──
  const bySection = new Map();
  for (const c of list) {
    const key = String(c?.section || 'unsectioned');
    if (!bySection.has(key)) bySection.set(key, []);
    bySection.get(key).push(c);
  }
  for (const [section, group] of bySection) {
    for (let i = 0; i < group.length; i++) {
      for (let j = i + 1; j < group.length; j++) {
        const a = closingConstruction(doOf(group[i]));
        const b = closingConstruction(doOf(group[j]));
        if (!a.length || !b.length) continue;
        const prefix = sharedPrefix(a, b);
        if (isConstruction(prefix)) {
          violations.push({
            code: 'CLOSING_DUPLICATE',
            detail:
              `${section}: ${group[i].slug} and ${group[j].slug} close the same way — ` +
              `"${prefix.join(' ')}…" in both ("${a.join(' ')}" / "${b.join(' ')}")`,
          });
        }
      }
    }
  }

  // ── verb distribution: REPORTED, NEVER FAILED ──
  // Twenty-one lines open with "Read" because twenty-one cards are about reading a label,
  // and that is the physical act. Swapping in synonyms to flatten a histogram makes each
  // line less precise and the corpus no less repetitive. Precision beats variety, so this
  // is a number to look at, not a gate.
  const counts = new Map();
  for (const c of list) {
    const v = firstToken(doOf(c));
    if (v) counts.set(v, (counts.get(v) || 0) + 1);
  }
  const verbs = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([verb, n]) => ({ verb, n }));

  // ── copula abstraction: REPORTED, NEVER FAILED ──
  // Added 2026-08-02 after the monetization copy pass, where `antithesisChime` PASSED a
  // line that was rejected on sight ("The cart is yours. Keeping it is the membership").
  // It fires on a rhetorical shape rather than a checkable fact, which is weaker footing
  // than anything else here, so it reports. Measured at zero across 961 corpus fields on
  // the day it landed — promote it to a violation only if that holds over time.
  const copula = [];
  for (const c of list) {
    for (const [field, text] of Object.entries({
      headline: c?.headline, do: doOf(c), why: c?.why, tier_note: c?.tier_note,
      detail: c?.detail, kristy_take: c?.kristy_take,
    })) {
      if (!text) continue;
      for (const h of copulaAbstraction(text)) {
        copula.push({ slug: c.slug, field, clause: h.clause, noun: h.noun });
      }
    }
  }

  return {
    violations,
    report: { verbs, emDashShare: share, total: list.length, copulaAbstraction: copula },
  };
}

/* ═══════════════ Readable in the aisle (VOICE_SPEC R2–R4) ═══════════════
   Not wired into lintCard yet (K13); K5–K12 rewrite the cards it fires on.
   Thresholds measured 2026-10-06 over the 109 curated cards: headline+do p95 25 / max 25;
   short_answer p50 62 / max 112; sentence p90 23 / p95 27 / max 43.
   IC-1 (2026-10-14): raised to 28 with the 14-word front. */
export const HEADLINE_DO_MAX = 28; // [PLACEHOLDER] IC-1
export const SHORT_ANSWER_MAX = 40;
export const SENTENCE_MAX = 20;
const READ_FIELDS = ['decision', 'short_answer', 'why', 'look_for', 'watch_out', 'pick_steps', 'science'];
// ponytail: short abbreviation list; extend when a real card splits wrong.
const ABBREV = /\b(e\.g|i\.e|vs|oz|lb|lbs|etc|approx|U\.S)\./gi;
const wordCount = (s) => String(s || '').split(/\s+/).filter(Boolean).length;

/** Split on . ! ? followed by whitespace or end; decimals and ABBREV stay whole. */
export function sentences(text) {
  return String(text || '')
    .replace(ABBREV, (m) => m.replace(/\./g, '\u0000'))
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.replace(/\u0000/g, '.').trim())
    .filter(Boolean);
}

/** Readability findings, same {code, field, detail} shape as voiceTics. Empty is the passing state. */
export function readability(card) {
  const out = [];
  const id = card?.id ?? card?.slug;
  const headline = card?.decision ?? card?.headline;
  const doLine = doLines[id] ?? card?.do ?? card?.do_line;
  const hd = wordCount(headline) + wordCount(doLine);
  if (hd > HEADLINE_DO_MAX) {
    out.push({ code: 'READ_FIVE_SECONDS', field: 'decision', detail: `headline + do line run ${hd} words; the bar is ${HEADLINE_DO_MAX}` });
  }
  const sa = wordCount(card?.short_answer);
  if (sa > SHORT_ANSWER_MAX) {
    out.push({ code: 'READ_FIVE_SECONDS', field: 'short_answer', detail: `${sa} words; the bar is ${SHORT_ANSWER_MAX}` });
  }
  for (const field of READ_FIELDS) {
    const v = field === 'look_for' ? (card?.look_for ?? card?.buying_tips)
      : field === 'decision' ? (card?.decision ?? card?.headline)
      : card?.[field];
    if (v == null) continue;
    for (const raw of [].concat(v)) {
      // look_for entries project labels_decoded as "Term — meaning": that one leading
      // separator is not an aside. Drop the term; a second em-dash still fires.
      const text = field === 'look_for' && typeof raw === 'string' ? raw.replace(/^[^—]*? — /, '') : raw;
      for (const s of sentences(text)) {
        const n = wordCount(s);
        if (n > SENTENCE_MAX) {
          out.push({ code: 'READ_SENTENCE_LONG', field, detail: `${n} words; the bar is ${SENTENCE_MAX}: "${s}"` });
        }
        const stacked = (s.match(/;/g) || []).length + (s.match(/\(/g) || []).length;
        if (s.includes('—')) out.push({ code: 'READ_STACKED', field, detail: `em-dash aside: "${s}"` });
        else if (stacked > 1) out.push({ code: 'READ_STACKED', field, detail: `${stacked} semicolons/parentheticals in one sentence: "${s}"` });
      }
    }
  }
  return out;
}

/* ═══════════════ KTIGHT: pick_steps + science ═══════════════
   The shelf-readable pick (1-3 steps) and one paragraph of why. Not wired into lintCard:
   presence is the ratchet ledger's job (test/ktight.test.js), so a card with neither field
   passes here. */
export const MAX_STEP_WORDS = MAX_DO_WORDS;
export const MAX_SCIENCE_WORDS = 70;
const REDIRECT = [
  /\b(spend|save|put)\b[^.]{0,40}\b(money|budget)\b/i,
  /\b(money|budget)\b[^.]{0,30}\b(elsewhere|instead|toward|towards)\b/i,
];

export const CERTIFIER_NAMES = Object.freeze([
  'Certified Humane', 'American Grassfed Association', 'Animal Welfare Approved',
  'Global Animal Partnership', 'Certified Organic', 'USDA Organic',
  'Non-GMO Project Verified', 'Regenerative Organic Certified', 'Real Organic Project',
  'Marine Stewardship Council', 'Certified Naturally Grown', 'Demeter', 'Marine Stewardship',
]);

export const CONGLOMERATE_OWNED = Object.freeze([
  'PepsiCo', 'Pepsi', 'Tyson', 'JBS', 'Cargill', 'National Beef', 'Smithfield', 'Hormel',
  'Nestle', 'Nestlé', 'Danone', 'Lactalis', 'Unilever', 'Kraft Heinz', 'General Mills',
  'Kellogg', 'Kellanova', 'Conagra', 'Mars', 'Mondelez', 'Coca-Cola', 'Campbell', 'Bolton',
]);

// Unicode boundaries keep Nestlé whole, and avoid blocking names inside longer words.
const VB_BLOCKED = new RegExp(
  `(?<![\\p{L}\\p{N}_])(?:${CONGLOMERATE_OWNED.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![\\p{L}\\p{N}_])`,
  'iu',
);
export const VB_STORES = Object.freeze(['Whole Foods', 'Sprouts', "Trader Joe's", 'Costco']);
const VB_PRICE = /\$|\bprices?\b|\bcheap|\bcosts?\b|\bafford|\bdeal\b|\bsale\b/i;
const VB_NEGATIVE = /\b(than|unlike|other brands?|big brands?|competitors?|worse|inferior|beats?)\b/i;
const VB_STOPWORDS = new Set([
  'that', 'with', 'this', 'from', 'have', 'each', 'your', 'more', 'they', 'them',
  'also', 'into', 'only', 'over', 'than', 'then', 'when', 'will', 'been', 'were',
]);
const vbTokens = (text) => new Set(
  (text.toLowerCase().match(/[a-z]{4,}/g) || []).filter((t) => !VB_STOPWORDS.has(t)),
);

function lintBrandVoice(text, fail) {
  if (hasFirstPerson(text)) fail('VB_FIRST_PERSON', `no first person: "${text}"`);
  if (text.includes('—')) fail('VB_EM_DASH', `no em-dash asides: "${text}"`);
  const british = britishSpellings(text);
  if (british.length) fail('COPY_BRITISH', `American spelling: ${british.join(', ')}`);
  if (VB_PRICE.test(text)) fail('VB_PRICE', `no price claims: "${text}"`);
  if (VB_NEGATIVE.test(text)) fail('VB_NEGATIVE', `positive brand facts only: "${text}"`);
}

/** Lint optional vetted brands on one entry. Empty is the passing state. */
export function lintVettedBrands(entry) {
  const e = entry || {};
  const brands = e.vetted_brands;
  const out = [];
  const fail = (code, detail) => out.push({ code, detail });
  if (brands == null) return out;
  if (!Array.isArray(brands)) {
    fail('VB_SHAPE', 'vetted_brands must be an array of 3-5 brands');
    return out;
  }
  if (!brands.length) return out;
  if (brands.length < 3 || brands.length > 5) fail('VB_SHAPE', 'vetted_brands must hold 3-5 brands');
  const rung = vbTokens(['decision', 'pick_steps', 'buying_tips', 'tier_note']
    .flatMap((f) => stringsIn(e[f])).join(' '));
  const seen = new Set();
  const keys = ['name', 'why', 'source', 'owner'];
  for (const [i, brand] of brands.entries()) {
    const itemFail = (code, detail) => fail(code, `brand ${i + 1}: ${detail}`);
    if (!brand || typeof brand !== 'object' || Array.isArray(brand)
      || Object.keys(brand).some((k) => !keys.includes(k) && k !== 'stores')
      || keys.some((k) => typeof brand[k] !== 'string' || !brand[k].trim())) {
      itemFail('VB_KEYS', 'expected exactly name, why, source, owner (stores optional), each a non-empty string');
      continue;
    }
    if ('stores' in brand) {
      const st = brand.stores;
      if (!Array.isArray(st) || !st.length || st.some((x) => !VB_STORES.includes(x)) || new Set(st).size !== st.length) {
        itemFail('VB_STORES', `stores must be a non-empty array of unique names from: ${VB_STORES.join(', ')}`);
      }
    }
    const { name, why, source, owner } = brand;
    const normalized = name.trim().toLowerCase();
    if (seen.has(normalized)) itemFail('VB_DUP', `duplicate name: ${name}`);
    seen.add(normalized);
    if (name.length > 40) itemFail('VB_NAME_LONG', `name exceeds 40 characters: ${name}`);
    if (words(why) > 20 || !why.trim().endsWith('.') || /[?\r\n]/.test(why)) {
      itemFail('VB_WHY_SHAPE', 'why must end in a period, have at most 20 words, and no question or newline');
    }
    lintBrandVoice(why, itemFail);
    const otherNames = nameables(why).filter((n) => !normalized.includes(n.toLowerCase())
      && !CERTIFIER_NAMES.some((c) => c.toLowerCase() === n.toLowerCase()));
    if (otherNames.length) itemFail('VB_OTHER_NAME', `other names: ${otherNames.join(', ')}`);
    if ([...vbTokens(why)].filter((t) => rung.has(t)).length < 2) {
      itemFail('VB_RUNG', 'why must share at least two distinct content tokens with the entry rungs');
    }
    if (!/^https:\/\//.test(source)) itemFail('VB_SOURCE', 'source must start with https://');
    if ([name, owner, why].some((s) => VB_BLOCKED.test(s))) {
      itemFail('VB_OWNER_BLOCKED', 'name, owner or why names a blocked conglomerate');
    }
  }
  return out;
}

/** Lint the shared, positive-only note accompanying vetted brands. */
export function lintVettedBrandsNote(text = VETTED_BRANDS_NOTE) {
  const out = [];
  const fail = (code, detail) => out.push({ code, detail });
  const line = String(text ?? '');
  if (!line.trim() || words(line) > 30 || !line.trim().endsWith('.') || /[?\r\n]/.test(line)) {
    fail('VB_NOTE_SHAPE', 'note must be non-empty, end in a period, have at most 30 words, and no question or newline');
  }
  lintBrandVoice(line, fail);
  if (VB_BLOCKED.test(line)) fail('VB_OWNER_BLOCKED', 'note names a blocked conglomerate');
  return out;
}

/** Lint the KTIGHT fields of one question entry. Empty is the passing state. */
export function lintPickSteps(entry) {
  const out = [];
  const e = entry || {};
  const hasSteps = 'pick_steps' in e;
  const hasScience = 'science' in e;
  if (!hasSteps && !hasScience) return out;
  const fail = (code, detail) => out.push({ code, detail });
  const texts = [];

  if (hasSteps) {
    const steps = e.pick_steps;
    if (!Array.isArray(steps) || steps.length < 1 || steps.length > 3 || steps.some((s) => typeof s !== 'string')) {
      fail('STEPS_SHAPE', 'pick_steps is a string[] of 1-3 lines');
    } else {
      const doLine = normText(doLines[e.id]);
      for (const step of steps) {
        if (!step.trim()) { fail('STEPS_EMPTY', 'a blank step'); continue; }
        texts.push(step);
        if (words(step) > MAX_STEP_WORDS) fail('STEPS_TOO_LONG', `${words(step)}w > ${MAX_STEP_WORDS}: "${step}"`);
        if (!/\.$/.test(step.trim()) || step.includes('?')) fail('STEPS_NOT_CLOSED', `a step ends in "." and never asks: "${step}"`);
        if (doLine && normText(step) === doLine) fail('STEPS_COPIES_DO', `a step may extend the do line, never copy it: "${step}"`);
      }
    }
  }

  if (hasScience) {
    const sci = e.science;
    if (typeof sci !== 'string' || !sci.trim()) {
      fail('SCIENCE_SHAPE', 'science is one non-empty string');
    } else {
      texts.push(sci);
      if (/\n/.test(sci) || /^\s*([-•*]|\d+[.)])\s/.test(sci)) fail('SCIENCE_NOT_PARAGRAPH', 'science is one paragraph, no newline or list marker');
      if (words(sci) > MAX_SCIENCE_WORDS) fail('SCIENCE_TOO_LONG', `${words(sci)}w > ${MAX_SCIENCE_WORDS}`);
    }
  }

  const { pick_steps: _s, science: _c, ...rest } = e;
  const known = new Set(JSON.stringify(rest).match(/\d+/g) || []);
  for (const t of texts) {
    if (hasFirstPerson(t)) fail('KT_FIRST_PERSON', `no I/me/my/we/our: "${t}"`);
    if (t.includes('—')) fail('KT_EM_DASH', `no em-dash asides: "${t}"`);
    for (const n of t.match(/\d+/g) || []) {
      if (!known.has(n)) fail('KT_NEW_NUMBER', `"${n}" appears nowhere else in the entry: "${t}"`);
    }
    if (REDIRECT.some((re) => re.test(t))) fail('KT_REDIRECT', `no money redirect: "${t}"`);
    for (const b of britishSpellings(t)) fail('COPY_BRITISH', `American spelling: "${b}"`);
    if (STRAIGHT_QUOTE.test(t)) fail('COPY_STRAIGHT_QUOTE', `typographic quotes only: "${t}"`);
  }
  const steps = Array.isArray(e.pick_steps) ? e.pick_steps.filter((s) => typeof s === 'string') : [];
  const science = typeof e.science === 'string' ? e.science : '';
  // Allowlisted sentences still run the lock; only their CLAIM_TREATMENT finding is dropped.
  const allowed = (s) => PRESERVATION_CURE_SENTENCES.has(s);
  const unlisted = (t) => sentences(t).filter((s) => !allowed(s)).join(' ');
  const exempt = [...steps, science].flatMap(sentences).filter(allowed);
  const hits = [
    ...claimLockViolations({ look_for: steps.map(unlisted), detail: unlisted(science) }),
    ...claimLockViolations({ look_for: exempt, detail: '' }).filter((v) => v.code !== 'CLAIM_TREATMENT'),
  ];
  for (const v of hits) fail(`KT_${v.code}`, v.detail);
  return out;
}

// INVARIANT: each sentence reviewed as preservation sense; adding one is a reviewed corpus change, never a regex.
// Exact pick_steps/science sentences (as split by sentences()) whose meat-cure wording trips the claim lock's
// treatment rule. Any other sentence, including a near-miss of one of these, reads the raw lock. Fail-closed.
export const PRESERVATION_CURE_SENTENCES = Object.freeze(new Set([
  "Read the ingredients list; every curing substance has to be named there.",
  "‘Uncured’ meat is cured, using celery powder instead of added nitrite.",
  "Celery powder is a concentrated natural nitrate source, so it is a curing agent, not the absence of one.",
  "“Uncured” can still mean celery-based curing; read the qualifier.",
  "Ham is the cured leg of pork, and its product name tells how much water the curing added.",
]));

/* ═══════════════════════════ Health first (chf-1) ═══════════════════════════ */

// EVERY CARD AIMS AT THE CLOSEST-TO-NATURE VERSION, NOT THE COOK (Devon 2026-10-12). "80/20
// for burgers" picks for the pan; the card picks for the body. And a health fact shared by a
// family lives on ONE owner card; siblings carry a pointer step `<Read>: see <Owner title>.`
// Plan: docs/plans/card-health-first-plan.md ("One fact, one owner", Piece 1). Not wired into
// `lintCard`; the corpus test holds curated cards to it, with the cards that fail today
// listed below until later pieces empty the list.
export const HEALTH_FIRST_PENDING = new Set([]);

// Word-bounded, so `tender` never matches `tenderized` (a safety fact, not a cook's aim).
export const CULINARY_LEXICON =
  /\b(for burgers?|braise|braising|sear|searing|grill|grilling|bake|baking|roast|roasting|stew|stewing|recipe|crispy|chew|chewy|tender|tenderness|flavou?r|taste|melt|melts|melting|juicy)\b/i;
// Food safety is not cooking advice: a sentence naming a temperature or a spoilage sign stands.
// Bare `crisp` is a produce freshness sign, and ingredient/label names (baking soda, natural flavors) are not an aim.
export const CULINARY_SAFETY_ALLOW =
  /°F|internal temperature|spoil|slime|off smell|sour smell|use-by|sell-by|use by|sell by|baking (soda|powder)|(natural|artificial) flavou?rs?|flavou?r claim/i;

const sentencesOf = (s) => String(s || '').split(/(?<=[.!?])\s+/).filter((x) => x.trim());

export function lintCulinaryAim(entry) {
  const out = [];
  const scan = (field, text) => {
    for (const s of sentencesOf(text)) {
      if (CULINARY_LEXICON.test(s) && !CULINARY_SAFETY_ALLOW.test(s)) out.push({ code: 'CULINARY_AIM', field, text: s });
    }
  };
  if (typeof entry?.decision === 'string') scan('decision', entry.decision);
  if (typeof entry?.cart_pick === 'string') scan('cart_pick', entry.cart_pick);
  for (const step of Array.isArray(entry?.pick_steps) ? entry.pick_steps : []) {
    if (typeof step === 'string') scan('pick_steps', step);
  }
  return out;
}

/* ═══════════════════════════ Look-for scope (S3) ═══════════════════════════ */

// LOOK FOR IS THE HEALTHIEST-VERSION CRITERIA, NOT THE KITCHEN (Devon 2026-11-06, handoff
// lookfor-scope-plan.md). A line in look_for, pick_steps or buying_tips (projected as Look for)
// names a label, seal, grade, ingredient or source; storing, ripening, rinsing, cooking and
// tasting belong to the five home cards. Not wired into `lintCard` (counterGenerate.js runs that
// on generated cards, and the one live generated card was never read against this list); the
// corpus test holds the curated KB. scripts/lookfor/classify.mjs tags with the same vocabulary.
export const LOOKFOR_OFF_TOPIC = Object.freeze({
  storage: /\bstore (it|them|whole|cut|just|away)\b|^store\b|\b(in|back in) the (fridge|freezer)\b|\bhome freezer\b|\bkeep\b[^.;]{0,30}\b(cold|in the|out of the)\b|\bkeeps? (up to |about |for )?(several|a few|one|two|\d+( to \d+)?) (days?|weeks?|months?)\b|\b(once|after) open(ed|ing)\b|\bopened (jar|tub|bottle|pack|bag)\b|\buse (it |them )?within\b|\bfinish an? opened\b|\bfreeze (an?|it|them)\b|\bthaw\b|\bjust above freezing\b/i,
  ripening: /\bripen(s|ing|ed)?\b|\bripeness\b/i,
  rinse: /\brins(e|es|ing)\b|\bwash (it|them|before|under)\b/i,
  cook: /^(cook|toast|roast|bake|grill|sear|boil|simmer|fry|saut[eé])\b|\b(toast|roast|bake|grill|sear|boil|simmer|fry) (it|them)\b|\bdry pan\b|\bbefore (cooking|cutting)\b/i,
  taste: /\btast(e|es) (like|of)\b|\btasting\b/i,
});
// Label claims and buying criteria that use a handling word; masked before the test. Each must hit
// the vocabulary (lookforScope.test), so a dead allow entry cannot hide here.
export const LOOKFOR_ALLOW = Object.freeze([
  [/\b(tree|vine)[- ]ripened\b/gi, 'a label claim on the pack, not a ripening instruction'],
]);
export const LOOKFOR_HOME = Object.freeze(new Set(['washing_produce', 'produce_storage', 'baking_soda_soak', 'revive_greens', 'freezing_produce']));
// Lines that still hit, held on purpose. Keyed `id\tline`. Can only shrink: the test fails when a
// listed line is gone from its card, so a fixed line must leave this list in the same commit.
export const LOOKFOR_GRANDFATHER = Object.freeze(new Map([
  ['produce_ripeness_by_item\tPick at staggered firmness so they ripen across the week, not all on Tuesday.', 'floor: question card needs 3 tips; no quoted criterion on the card'],
  ['flour_basics\tPick a small bag and keep it cold; whole-grain flour carries the oil in the germ.', 'mixed: small bag and whole-grain carry the line'],
  ['venison_game\tNo fresh venison: pick wrapped frozen venison from the same cold processor; it keeps 9 to 12 months.', 'mixed: the fallback pick carries the line; science repeats "9 to 12 months"'],
  ['sauerkraut\tPick it from the refrigerated case, and keep raw kraut cold at home.', 'mixed: the refrigerated-case criterion carries the line'],
  ['mayo\tOnce opened, keep it in the fridge and use it within 1 to 2 months.', 'apply.mjs HOLD: science repeats "1 to 2 months" (KT_NEW_NUMBER)'],
  ['fam_cured_seafood\tCheck the label for how it was cured and how to store it.', 'mixed: the cure-method label read carries the line'],
]));

// The first off-topic family a line hits, or null.
export function lookforOffTopic(text) {
  let s = String(text || '');
  for (const [re] of LOOKFOR_ALLOW) s = s.replace(re, ' ');
  return Object.keys(LOOKFOR_OFF_TOPIC).find((k) => LOOKFOR_OFF_TOPIC[k].test(s)) || null;
}

export function lintLookforScope(entry) {
  if (LOOKFOR_HOME.has(entry?.id)) return [];
  const out = [];
  for (const field of ['look_for', 'pick_steps', 'buying_tips']) {
    for (const line of Array.isArray(entry?.[field]) ? entry[field] : []) {
      if (typeof line !== 'string' || LOOKFOR_GRANDFATHER.has(`${entry.id}\t${line}`)) continue;
      const hit = lookforOffTopic(line);
      if (hit) out.push({ code: 'LOOKFOR_OFF_TOPIC', field, text: line, detail: `${hit} vocabulary in ${field}: Look for names the healthiest version (label, seal, grade, ingredient, source), never how to store, ripen, rinse, cook or taste it` });
    }
  }
  return out;
}

// THE TIER SENTENCE NEVER RESTATES THE GRAB (Devon 2026-11-07, v3-flat item page). The item page
// shows look_for[0] tagged "Grab this" and tier_note at the foot; the second must say something
// the first does not. Same measure as iOS `ShopDeckPageView.restates`: 80%+ of the shorter line's
// distinct words appear in the other. Takes a projected card (look_for) or a KB entry (buying_tips).
export function lintTierNoteVsLookFor(card) {
  const first = (card?.look_for ?? card?.buying_tips ?? [])[0];
  const tier = card?.tier_note;
  if (typeof first !== 'string' || typeof tier !== 'string') return [];
  const set = (s) => new Set(s.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean));
  const a = set(first), b = set(tier);
  if (!a.size || !b.size) return [];
  const shared = [...a].filter((w) => b.has(w)).length;
  if (shared < 0.8 * Math.min(a.size, b.size)) return [];
  return [{ code: 'TIER_NOTE_RESTATES_LOOK_FOR', field: 'tier_note', text: tier, detail: `tier_note repeats look_for[0] ("${first}"): the tier sentence must add what the grab line does not` }];
}

const KB_TITLE = new Map(perimeterKb.entries.map((e) => [e.id, e.title]));

const ownedFact = (fact, owner, family, pattern) => ({
  fact, owner, ownerTitle: KB_TITLE.get(owner), family, pattern,
});

export const OWNED_FACTS = [
  ownedFact('beef_raising', 'beef_grassfed_vs_grainfed',
    [
      'butcher_counter_asking', 'judging_meat_at_the_case', 'organ_meats', 'soup_bones'],
    /grass[- ]?(fed|finished)|grain[- ]?(fed|finished)/i),
  ownedFact('ruminant_grass_term', 'label_grass_fed_term',
    ['bison', 'venison_game', 'goat_sheep_dairy'], /grass[- ]?(fed|finished)/i),
  ownedFact('solution_added', 'pork_cuts_and_enhanced',
    ['ground_beef_lean_ratio', 'butcher_counter_asking',
      'judging_meat_at_the_case', 'lamb_goat', 'bison', 'venison_game'], /solution|enhanced/i),
  ownedFact('mech_tenderized', 'beef_grassfed_vs_grainfed',
    ['ground_beef_lean_ratio', 'butcher_counter_asking', 'judging_meat_at_the_case'],
    /mechanically tenderi[sz]ed|blade[- ]tenderi[sz]ed/i),
  ownedFact('bird_pig_raising', 'label_pasture_raised_feed',
    ['pork_cuts_and_enhanced'], /pasture[- ]raised|free[- ]range/i),
  ownedFact('wild_farmed', 'salmon_wild_vs_farmed',
    ['shrimp_imported_vs_domestic', 'white_fish', 'canned_fish_choosing'], /wild[- ]caught|farm[- ]raised|\bfarmed\b/i),
  ownedFact('phosphate_soak', 'scallops', ['shrimp_imported_vs_domestic', 'white_fish'], /phosphate|STPP|soaked/i),
  ownedFact('milk_processing', 'whole_vs_reduced_fat_milk',
    ['plain_kefir', 'cream_cheese', 'goat_sheep_dairy', 'grassfed_butter', 'ghee'], /ultra[- ]pasteuri[sz]ed|homogeni[sz]ed/i),
  ownedFact('oil_extraction', 'label_cold_pressed_expeller', ['cooking_oils'], /cold[- ]pressed|expeller|hexane|solvent/i),
  ownedFact('olive_grade', 'olive_oil_grades', ['cooking_oils'], /extra[- ]virgin/i),
  ownedFact('animal_fat', 'lard_tallow', ['cooking_oils'], /\b(lard|tallow)\b/i),
  ownedFact('dough_conditioners', 'sandwich_bread', ['bagels', 'pretzels', 'flour_basics', 'buns_rolls'], /dough conditioner/i),
  ownedFact('live_ferment', 'sauerkraut', ['kimchi', 'miso', 'fermented_pickles', 'olives'],
    /unpasteuri[sz]ed|live (and active )?cultures/i),
];

export const POINTER = /^[A-Z][^:]{0,40}: see (.+)\.$/;

// The front states the card's own buying ladder; a family card's front may name the owned
// standard (e.g. "100% grass-fed and grass-finished."), the depth may not.
export const REPEATED_CLAIM_FIELDS = [
  'why', 'short_answer', 'detail', 'science', 'kristy_take', 'tier_note',
  'pick_steps', 'buying_tips', 'look_for', 'watch_out', 'labels_decoded',
];

// Every string under a value, in order: prose fields hold strings, arrays and objects.
export function stringsIn(v, out = []) {
  if (typeof v === 'string') out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => stringsIn(x, out));
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => stringsIn(x, out));
  return out;
}

export function lintRepeatedClaim(entry) {
  const out = [];
  for (const row of OWNED_FACTS) {
    if (!row.family.includes(entry?.id)) continue;
    for (const field of REPEATED_CLAIM_FIELDS) {
      if (entry[field] == null) continue;
      // A labels_decoded `term` is the label's own printed word (like an alias); its meaning is still scanned.
      const value = field === 'labels_decoded' && Array.isArray(entry[field])
        ? entry[field].map((i) => (i && typeof i === 'object' ? { ...i, term: undefined } : i))
        : entry[field];
      for (const text of stringsIn(value)) {
        // L4 requires the section's canonical gloss on a family card, so the gloss itself is not a repeat.
        const unglossed = CANONICAL_GLOSSES.reduce((t, g) => t.split(g.gloss).join(''), text);
        if (!POINTER.test(text) && row.pattern.test(unglossed)) out.push({ code: 'REPEATED_CLAIM', fact: row.fact, field, text });
      }
    }
  }
  const titles = new Set(OWNED_FACTS.map((r) => r.ownerTitle));
  for (const text of stringsIn(entry?.pick_steps)) {
    const m = text.match(POINTER);
    if (m && !titles.has(m[1])) out.push({ code: 'POINTER_UNKNOWN_OWNER', field: 'pick_steps', text });
  }
  return out;
}

/* ═══════════════════════════ Section alignment ═══════════════════════════ */

export const CANONICAL_GLOSSES = [
  {
    id: 'G1', term: /100% grass[- ]fed or grass[- ]finished/i,
    sections: ['meat'], categories: null,
    gloss: '“grass-fed” is the producer’s own word unless a certifier’s seal audits it',
    trace: 'beef_grassfed_vs_grainfed; FSIS 2019 animal-raising-claims guideline, docs/research/card-align-sources.md block 1 (gate A1 fallback)',
  },
  {
    id: 'G2', term: /100% grass[- ]fed/i,
    sections: ['eggs_dairy'], categories: ['dairy'],
    gloss: 'the cows ate grass and hay, never grain',
    trace: 'AGW Certified Grassfed G17.0.1, card-align-sources.md block 2 (gate A2)',
  },
  {
    id: 'G3', term: /\bpasture[- ]raised\b/i,
    sections: ['meat', 'eggs_dairy'], categories: null,
    gloss: 'time outdoors on pasture, audited only with a certifier’s seal',
    // Plain-voice wording (Devon 2026-11-09, egg_labels); L4 accepts either.
    altGloss: 'time outdoors. Only a certifier’s seal checks it',
    trace: 'label_pasture_raised_feed',
  },
  {
    id: 'G4', term: /\borganic\b/i,
    sections: ['meat', 'eggs_dairy'], categories: null,
    gloss: 'certified organic feed and outdoor access',
    trace: '7 CFR 205.237 / 205.239, card-align-sources.md blocks 3a/3b',
  },
  {
    id: 'G5', term: /\borganic\b/i,
    sections: ['produce'], categories: null,
    gloss: 'grown without synthetic pesticides beyond a short approved list',
    trace: '7 CFR 205.105 / 205.601 (archive row due in M3)',
  },
  {
    id: 'G6', term: /\bnatural fats?\b/i,
    sections: ['bulk_pantry', 'frozen', 'eggs_dairy'], categories: null,
    gloss: 'tallow, olive oil, or coconut oil',
    trace: 'Devon ruling, kristys_standard',
  },
  {
    id: 'G7', term: /\bseed oils?\b/i,
    sections: ['bulk_pantry', 'frozen', 'eggs_dairy'], categories: null,
    gloss: 'sunflower, safflower, canola, soybean, corn, and cottonseed',
    trace: 'engine KB seed_oil entry names (S9)',
  },
];

// [PLACEHOLDER] lexical budgets from docs/CARD-ALIGNMENT-PLAN.md CA-1.
const STOPWORDS = new Set(('a an the and or of to in on for with from at by is are was were be it its ' +
  'this that these those as not no nor but if so than then there their they them what how when where ' +
  'which who your you any each all more most some such into out up over only also can will has have had do does').split(' '));
const HANDLING = /\b(?:seal(?:ed)?\b|leak|smell|odou?r|colou?r|cold\b|temperature|sell-by|use-by|expir|dent(?:ed|s)?\b|bulg|bruis|wash|stor(?:e|ed|age)\b|fridge)/i;
const FAMILIES = [/grass[- ]?(?:fed|finished)/i, /pasture[- ]raised/i, /\borganic\b/i, /wild[- ]caught/i];
const FIRST_RUNG_SPLIT = /\s+first\b|,\s*then\b|;\s*then\b|\bnever\b/i;
const SECTION_TIP_N = 5;
const SECTION_FIELDS_N = 6;
const SECTION_FRONT_N = 4;
const SECTION_REPEAT_CARDS = 3;

const norm = (s) => String(s).toLowerCase().replace(/[‘’]/g, "'").replace(/[“”]/g, '"');
const sectionCardStrings = (texts) => texts.filter((s) => typeof s === 'string' && s.trim() && !POINTER.test(s));

// Cut the union of canonical spans, keeping the pieces separate so a phrase cannot
// bridge over an exempt term or gloss. Repetition exemptions deliberately ignore scope.
function sectionSegments(raw) {
  const text = norm(raw);
  const spans = [];
  for (const row of CANONICAL_GLOSSES) {
    for (const m of text.matchAll(new RegExp(row.term.source, `${row.term.flags}g`))) {
      spans.push([m.index, m.index + m[0].length]);
    }
    const gloss = norm(row.gloss);
    for (let start = text.indexOf(gloss); start !== -1; start = text.indexOf(gloss, start + 1)) {
      spans.push([start, start + gloss.length]);
    }
  }
  spans.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  const segments = [];
  let end = 0;
  for (const [start, stop] of spans) {
    if (start > end) segments.push(text.slice(end, start));
    end = Math.max(end, stop);
  }
  if (end < text.length) segments.push(text.slice(end));
  return segments;
}

function* sectionNgrams(texts, n) {
  for (const text of texts) {
    for (const segment of sectionSegments(text)) {
      const tokens = segment.match(/[a-z0-9%']+/g) || [];
      for (let i = 0; i + n <= tokens.length; i++) {
        const gram = tokens.slice(i, i + n);
        if (gram.filter((token) => !STOPWORDS.has(token)).length >= 2) yield gram.join(' ');
      }
    }
  }
}

// Resolve only the card's scoped rows. Longer matches consume their spans before
// shorter matches, but emitted rows always retain canonical table order.
function resolveSectionTerms(raw, section, category) {
  const text = norm(raw);
  const matches = [];
  CANONICAL_GLOSSES.forEach((row, index) => {
    if (!row.sections.includes(section) || (row.categories !== null && !row.categories.includes(category))) return;
    for (const m of text.matchAll(new RegExp(row.term.source, `${row.term.flags}g`))) {
      matches.push({ index, start: m.index, end: m.index + m[0].length });
    }
  });
  matches.sort((a, b) => (b.end - b.start) - (a.end - a.start) || a.start - b.start || a.index - b.index);
  const accepted = [];
  for (const match of matches) {
    if (!accepted.some((other) => match.start < other.end && other.start < match.end)) accepted.push(match);
  }
  const indices = new Set(accepted.map((match) => match.index));
  return CANONICAL_GLOSSES.filter((row, index) => indices.has(index));
}

/** Pure, opt-in section checks. Existing card and corpus lints stay independent. */
export function lintSections(tips, entries) {
  const out = [];
  for (const row of tips) {
    const tipOn = row.tip_aligned === true;
    const cardsOn = row.cards_aligned === true;
    if (!tipOn && !cardsOn) continue;
    const section = row.section;
    const cards = entries.filter((entry) => {
      const home = sectionForCategory(entry.category);
      return home !== null && home === section;
    });
    const tipStrings = [row.rule, ...(row.checks || [])].filter((s) => typeof s === 'string' && s.trim());
    const fields = cards.map((entry) => sectionCardStrings(REPEATED_CLAIM_FIELDS.flatMap((f) => stringsIn(entry[f]))));

    // L1: the first shared phrase in tip order gives at most one hit per card.
    if (tipOn) {
      const tipKeys = [...sectionNgrams(tipStrings, SECTION_TIP_N)];
      cards.forEach((entry, index) => {
        const texts = [...sectionCardStrings([entry.decision]), ...fields[index]];
        const keys = new Set(sectionNgrams(texts, SECTION_TIP_N));
        const phrase = tipKeys.find((key) => keys.has(key));
        if (phrase) out.push({ code: 'SECTION_TIP_REPEATS_CARD', section, id: entry.id, phrase });
      });
    }

    // L2: each card contributes once per phrase; equal id lists share one hit.
    if (cardsOn) {
      for (const [form, n] of [['fields', SECTION_FIELDS_N], ['front', SECTION_FRONT_N]]) {
        const holders = new Map();
        cards.forEach((entry, index) => {
          const texts = form === 'fields' ? fields[index] : sectionCardStrings([entry.decision, entry.tier_note]);
          for (const key of new Set(sectionNgrams(texts, n))) {
            if (!holders.has(key)) holders.set(key, []);
            holders.get(key).push(entry.id);
          }
        });
        const groups = new Set();
        for (const [phrase, heldBy] of holders) {
          if (heldBy.length < SECTION_REPEAT_CARDS) continue;
          const ids = [...heldBy].sort();
          const group = JSON.stringify(ids);
          if (groups.has(group)) continue;
          groups.add(group);
          out.push({ code: 'SECTION_PHRASE_REPEATED', section, form, ids, phrase });
        }
      }
    }

    // L3: preserve the raw tip text for review.
    if (tipOn) {
      for (const text of tipStrings) {
        if (HANDLING.test(text)) out.push({ code: 'SECTION_TIP_HANDLING', section, text });
      }
    }

    if (cardsOn) {
      // L4: a front's term needs its own gloss on this card, in one allowed string.
      for (const entry of cards) {
        // A pick has only its decision (PICK_FORBIDDEN_FIELDS bars tier_note, pick_steps and instead), so its one sentence carries the gloss itself.
        const glossTexts = [...(entry.kind === 'pick' ? ['decision'] : []), 'tier_note', 'pick_steps', 'instead'].flatMap((f) => stringsIn(entry[f])).map(norm);
        for (const termRow of resolveSectionTerms(entry.decision, section, entry.category)) {
          if (!glossTexts.some((text) => [termRow.gloss, termRow.altGloss].some((g) => g && text.includes(norm(g))))) {
            out.push({ code: 'TERM_UNGLOSSED', section, id: entry.id, row: termRow.id });
          }
        }
      }

      // L5: keep each cart pick within the front's families and first-rung terms.
      for (const entry of cards) {
        const pick = entry.cart_pick;
        if (typeof pick !== 'string' || !pick.trim()) continue;
        const decision = String(entry.decision ?? '');
        if (FAMILIES.some((family) => family.test(pick) && !family.test(decision))) {
          out.push({ code: 'CART_PICK_DISAGREES', section, id: entry.id, form: 'a' });
        }
        const rung = decision.split(FIRST_RUNG_SPLIT)[0];
        if (resolveSectionTerms(rung, section, entry.category).some((termRow) =>
          !termRow.term.test(pick) && !norm(pick).includes(norm(termRow.gloss)))) {
          out.push({ code: 'CART_PICK_DISAGREES', section, id: entry.id, form: 'b' });
        }
      }
    }
  }
  return out;
}
