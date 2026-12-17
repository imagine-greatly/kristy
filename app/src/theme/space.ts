// kristy-ios Kristy/DesignSystem/Radius.swift.
export const radius = {
  /** Anything holding content: card, sheet, row block. */
  card: 4,
  /** The screen's one primary action rendered as a block, plus text inputs. */
  control: 12,
  /** The paper checkbox. */
  checkbox: 3,
  /** Every other pressable thing is a capsule. */
  pill: 9999,
} as const;

/** TF5 D0 spacing rhythm, 4/8/12/20/32. */
export const space = {
  xs: 4,
  s: 8,
  m: 12,
  l: 20,
  xl: 32,
} as const;
