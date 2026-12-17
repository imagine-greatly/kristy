import type { TextStyle } from 'react-native';

// kristy-ios Kristy/DesignSystem/Typography.swift. Kristy speaks in Fraunces; the app labels in
// Inter. Each family is a static cut (scripts/cut-fonts.py) named by its PostScript name, which
// is also its filename and its web useFonts key. Never set fontWeight on these: the weight is
// baked into the cut, and a fontWeight makes iOS synthesize or fall back.
export const face = {
  /** Fraunces 500, opsz 72, SOFT 100, WONK 1: masthead, display, verdict headline. */
  display: 'KristyFraunces-Display',
  /** Fraunces 500, opsz 96: the wordmark, on the seal only. */
  wordmark: 'KristyFraunces-Wordmark',
  /** Fraunces 500, opsz 24: the do line. */
  lead: 'KristyFraunces-Lead',
  /** Fraunces 600, opsz 17: the shop deck's row lead. */
  deckLead: 'KristyFraunces-DeckLead',
  /** Fraunces 400, opsz 14: Kristy speaking inside a row. */
  voice: 'KristyFraunces-Voice',
  ui: 'KristyInter-Regular',
  uiMedium: 'KristyInter-Medium',
  uiSemibold: 'KristyInter-SemiBold',
} as const;

type Role = { family: string; size: number; cap: number | null };

// Size and Dynamic Type cap per role, from Typography.swift (caps: Devon 2026-10-21).
const roles = {
  masthead: { family: face.display, size: 36, cap: 46 },
  surfaceTitle: { family: face.display, size: 28, cap: 44 },
  pullQuote: { family: face.display, size: 28, cap: 44 },
  verdictHeadline: { family: face.display, size: 28, cap: 44 },
  wordmark: { family: face.wordmark, size: 34, cap: null },
  doLine: { family: face.lead, size: 20, cap: 40 },
  deckRowLead: { family: face.deckLead, size: 17, cap: 38 },
  voiceLine: { family: face.voice, size: 15, cap: 38 },
  uiLead: { family: face.uiSemibold, size: 20, cap: 40 },
  uiTitle: { family: face.uiSemibold, size: 28, cap: 44 },
  eyebrow: { family: face.uiSemibold, size: 12, cap: 24 },
  caption: { family: face.uiMedium, size: 15, cap: 30 },
  button: { family: face.uiMedium, size: 15, cap: 30 },
  label: { family: face.uiMedium, size: 15, cap: 30 },
  deck: { family: face.ui, size: 15, cap: 38 },
  body: { family: face.ui, size: 15, cap: 38 },
  bodyEmphasis: { family: face.uiMedium, size: 15, cap: 38 },
  sectionTitle: { family: face.uiSemibold, size: 20, cap: 40 },
} as const satisfies Record<string, Role>;

export type TypeRole = keyof typeof roles;

/** Text props for a role: style plus maxFontSizeMultiplier = cap / size. */
export function type(role: TypeRole): { style: TextStyle; maxFontSizeMultiplier?: number } {
  const r: Role = roles[role];
  const style: TextStyle = { fontFamily: r.family, fontSize: r.size };
  return r.cap === null ? { style } : { style, maxFontSizeMultiplier: r.cap / r.size };
}

/** Eyebrow / section label: uppercase Inter 600 12, tracked 0.8 (SectionLabel). */
export const eyebrowCase: TextStyle = { textTransform: 'uppercase', letterSpacing: 0.8 };
