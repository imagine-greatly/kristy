import { router } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Platform, Pressable, StyleSheet, Text, View, type StyleProp, type TextStyle } from 'react-native';

import { palette, space, type, type TypeRole } from '@/theme';

// kristy-ios Surfaces/Counter/CounterSurface.swift + CounterNavigationViews.swift: the small
// shared pieces of the Counter. Glyphs are type (the Swift SuggestionLine's "›"), not art.

export function T({
  role,
  color = palette.inkBody,
  style,
  children,
  ...rest
}: {
  role: TypeRole;
  color?: string;
  style?: StyleProp<TextStyle>;
  children: ReactNode;
  accessibilityRole?: 'header' | 'text';
  testID?: string;
}) {
  const t = type(role);
  return (
    <Text maxFontSizeMultiplier={t.maxFontSizeMultiplier} style={[t.style, { color }, style]} {...rest}>
      {children}
    </Text>
  );
}

/** Counter eyebrows: gold text, caps, tracked. */
export function CounterEyebrow({ children }: { children: string }) {
  return (
    <T role="eyebrow" color={palette.goldText} style={styles.eyebrow} accessibilityRole="header">
      {children}
    </T>
  );
}

/** The 1pt rule that parts blocks on the Counter. */
export function CounterRule() {
  return <View style={styles.rule} accessibilityElementsHidden importantForAccessibility="no" />;
}

/** A hairline in gold: the one gold rule per block. */
export function GoldRule() {
  return <View style={styles.goldRule} accessibilityElementsHidden importantForAccessibility="no" />;
}

/** Tier 3: plain hairline secondary action ("Try again"). */
export function HairlineAction({ title, onPress, testID }: { title: string; onPress: () => void; testID?: string }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} testID={testID} style={styles.hairline}>
      <T role="label" color={palette.ink}>
        {title}
      </T>
    </Pressable>
  );
}

/** A suggestion as a ruled question line. Forest Inter 16, trailing "›", 44pt pitch. */
export function SuggestionLine({ text, ruledAbove, onPress }: { text: string; ruledAbove: boolean; onPress: () => void }) {
  return (
    <View>
      {ruledAbove ? <CounterRule /> : null}
      <Pressable accessibilityRole="link" onPress={onPress} style={styles.suggestion}>
        <T role="body" color={palette.green} style={styles.suggestionFill}>
          {text}
        </T>
        <T role="body" color={palette.green} style={styles.suggestionText}>
          ›
        </T>
      </Pressable>
    </View>
  );
}

/** Marked lines, always open. Watch out's mark is orange; the glyph carries the difference. */
export function CounterChecklist({ items, mark, markColor }: { items: string[]; mark: string; markColor: string }) {
  return (
    <View style={{ gap: space.s }}>
      {items.map((item, i) => (
        <View key={i} style={styles.checkRow}>
          <T role="caption" color={markColor} style={styles.mark}>
            {mark}
          </T>
          <T role="body" style={styles.flex}>
            {item}
          </T>
        </View>
      ))}
    </View>
  );
}

/** Ruled row, ink label, trailing chevron; its group opens below behind a thin ochre thread. */
export function CounterDepthDisclosure({ label, testID, children }: { label: string; testID?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <View>
      <CounterRule />
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen(!open)}
        testID={testID}
        style={styles.disclosure}>
        <T role="bodyEmphasis" color={palette.ink} style={styles.flex}>
          {label}
        </T>
        <T role="caption" color={palette.ink} style={open ? styles.chevronOpen : undefined}>
          ›
        </T>
      </Pressable>
      {open ? (
        <View style={styles.group}>
          <View style={styles.thread} />
          <View style={[styles.flex, { gap: space.s }]}>{children}</View>
        </View>
      ) : null}
    </View>
  );
}

/** Web only: the stack header is hidden there (it would sit under the floating tab bar). */
export function WebBack() {
  if (Platform.OS !== 'web') return null;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={() => (router.canGoBack() ? router.back() : router.replace('/counter'))} style={styles.back}>
      <T role="uiTitle" color={palette.ink}>
        ‹
      </T>
    </Pressable>
  );
}

/** "Loading…" while a load is in flight, muted. */
export function Loading() {
  return (
    <T role="body" color={palette.inkMuted}>
      Loading…
    </T>
  );
}

/** A skeleton, not a spinner: eyebrow / headline / headline / do. Shapes, no words. */
export function AskSkeleton() {
  return (
    <View style={styles.skeleton} accessibilityLabel="Reading the counter…">
      {[
        [90, 9],
        [250, 15],
        [210, 15],
        [170, 11],
      ].map(([w, h], i) => (
        <View key={i} style={[styles.bar, { width: w, height: h }]} />
      ))}
    </View>
  );
}

export const styles = StyleSheet.create({
  flex: { flex: 1 },
  eyebrow: { textTransform: 'uppercase', letterSpacing: 1.4 },
  rule: { height: 1, backgroundColor: palette.rule },
  goldRule: { height: 1, backgroundColor: palette.gold },
  hairline: {
    alignSelf: 'flex-start',
    minHeight: 44,
    paddingHorizontal: 16,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: palette.rule,
    justifyContent: 'center',
    marginTop: space.s,
  },
  suggestion: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 8 },
  suggestionText: { fontSize: 16 },
  suggestionFill: { flex: 1, fontSize: 16 },
  back: { minWidth: 44, minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
  webTop: { paddingTop: Platform.OS === 'web' ? 64 : 0 },
  checkRow: { flexDirection: 'row', gap: space.s, alignItems: 'baseline' },
  mark: { width: 12 },
  disclosure: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: space.s },
  chevronOpen: { transform: [{ rotate: '90deg' }] },
  group: { flexDirection: 'row', gap: space.m, paddingBottom: space.m },
  thread: { width: 1, backgroundColor: palette.ochre },
  skeleton: { gap: 10, padding: space.l, backgroundColor: palette.card, borderRadius: 4 },
  bar: { borderRadius: 9999, backgroundColor: palette.rule },
});
