import type { TextStyle, ViewStyle } from 'react-native';

import { palette } from './palette';
import { radius } from './space';

// THE BUTTON RULE (kristy-ios CLAUDE.md 5.9a, Controls.swift). Exactly one primary per screen:
// tier 1 or tier 2. Gold is never a button, fill or label.
//   1 forest fill, onForest text, small (<=140pt): Ask, Go, a field's submit. Capsule.
//   2 forest hairline on card, large: Start shopping, Sign in. Block, radius.control.
//   3 plain rule hairline, secondary: Scan, Counter, Add to cart. Capsule.
//   4 forest text + chevron, tertiary: The full read, Not now. No frame.
// Disabled steps to a raised surface and muted ink, never to a faded fill.
export const buttons = {
  primarySmall: {
    container: {
      backgroundColor: palette.green,
      borderRadius: radius.pill,
      minHeight: 44,
      maxWidth: 140,
      paddingHorizontal: 18,
      alignItems: 'center',
      justifyContent: 'center',
    } satisfies ViewStyle,
    label: { color: palette.onForest } satisfies TextStyle,
  },
  primaryLarge: {
    container: {
      backgroundColor: palette.card,
      borderColor: palette.green,
      borderWidth: 1,
      borderRadius: radius.control,
      minHeight: 56,
      alignSelf: 'stretch',
      alignItems: 'center',
      justifyContent: 'center',
    } satisfies ViewStyle,
    label: { color: palette.green } satisfies TextStyle,
  },
  secondary: {
    container: {
      borderColor: palette.rule,
      borderWidth: 1,
      borderRadius: radius.pill,
      minHeight: 44,
      paddingHorizontal: 16,
      alignItems: 'center',
      justifyContent: 'center',
    } satisfies ViewStyle,
    label: { color: palette.ink } satisfies TextStyle,
  },
  tertiary: {
    container: {
      minHeight: 44,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    } satisfies ViewStyle,
    label: { color: palette.green } satisfies TextStyle,
  },
  disabled: {
    container: { backgroundColor: palette.cardRaised, borderColor: palette.rule } satisfies ViewStyle,
    label: { color: palette.inkMuted } satisfies TextStyle,
  },
} as const;
