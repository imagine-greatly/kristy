// Colour truth is kristy-ios Brand/tokens.json. `tokens` copies every non-`dark_*` entry
// verbatim; scripts/check-theme.ts fails if any value drifts or a token goes missing.
// Light only: there is no dark scheme, so no dark slot exists here.
export const tokens = {
  paper: '#E9E2D0',
  card: '#FAF7EF',
  ink: '#17231C',
  inkBody: '#38443C',
  inkMuted: '#535A50',
  green: '#14472F',
  cartEggsDairy: '#4F7A5F',
  cartProduce: '#9DB3A2',
  ochre: '#5D450E',
  orange: '#7E2E0D',
  danger: '#822718',
  rule: '#D3C9B2',
  plate: '#14472F',
  // Seal artwork only; never a UI colour.
  brass: '#C4A65A',
  black: '#000000',
  white: '#FFFFFF',
  tint: '#EDE5D2',
  // Gold: eyebrow text, hairline rules, the listening ring. Never a button or body text.
  gold: '#A88A4A',
  goldText: '#6E5520',
  goldOnForest: '#D2B26A',
  onForest: '#F8F2E5',
} as const;

export type TokenName = keyof typeof tokens;

// Palette.swift names that are not tokens: each is a token plus an optional alpha, exactly as
// the Swift asset catalog holds them. The check script verifies `token` exists in tokens.json.
export const derived = {
  cardRaised: { token: 'card', alpha: 1 },
  paperDeep: { token: 'paper', alpha: 1 },
  greenInk: { token: 'paper', alpha: 1 },
  dangerBorder: { token: 'danger', alpha: 1 },
  error: { token: 'danger', alpha: 1 },
  checkboxRest: { token: 'ink', alpha: 0.55 },
  dangerTint: { token: 'danger', alpha: 0.12 },
  ochreTint: { token: 'ochre', alpha: 0.09 },
  orangeTint: { token: 'orange', alpha: 0.09 },
  scrim: { token: 'ink', alpha: 0.62 },
  scrimSoft: { token: 'paper', alpha: 0.55 },
} as const satisfies Record<string, { token: TokenName; alpha: number }>;

function rgba(hex: string, alpha: number): string {
  if (alpha === 1) return hex;
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

type DerivedName = keyof typeof derived;

export const palette = {
  ...tokens,
  ...(Object.fromEntries(
    Object.entries(derived).map(([name, d]) => [name, rgba(tokens[d.token], d.alpha)]),
  ) as Record<DerivedName, string>),
};
