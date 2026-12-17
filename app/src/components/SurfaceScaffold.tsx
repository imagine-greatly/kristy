import type { ReactNode } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { eyebrowCase, palette, space, type } from '@/theme';

// kristy-ios Surfaces/SurfaceScaffold.swift: the empty shell of a surface. Shared so the four
// tabs cannot drift apart before they have content.
type Props = { eyebrow?: string; title: string; action?: ReactNode; note?: string; children?: ReactNode };

export function SurfaceScaffold({ eyebrow, title, action, note, children }: Props) {
  const eyebrowType = type('eyebrow');
  const titleType = type('surfaceTitle');
  const noteType = type('deck');
  return (
    <SafeAreaView style={styles.ground} edges={['top']}>
      <ScrollView contentContainerStyle={styles.column}>
        {eyebrow ? (
          <Text
            accessibilityRole="header"
            maxFontSizeMultiplier={eyebrowType.maxFontSizeMultiplier}
            style={[eyebrowType.style, eyebrowCase, { color: palette.inkMuted }]}>
            {eyebrow}
          </Text>
        ) : null}
        <View style={styles.heading}>
          <Text
            accessibilityRole="header"
            maxFontSizeMultiplier={titleType.maxFontSizeMultiplier}
            style={[titleType.style, { color: palette.ink, flex: 1 }]}>
            {title}
          </Text>
          {action}
        </View>
        {note ? (
          <Text
            maxFontSizeMultiplier={noteType.maxFontSizeMultiplier}
            style={[noteType.style, { color: palette.inkMuted }]}>
            {note}
          </Text>
        ) : null}
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  heading: { flexDirection: 'row', alignItems: 'center', gap: space.m },
  // width: web's tab container is a flex row, so the screen must not grow with its text.
  ground: { flex: 1, width: '100%', backgroundColor: palette.paper },
  // Web's tab bar floats over the top 64px; native's sits at the bottom.
  column: { paddingHorizontal: space.l, paddingTop: Platform.OS === 'web' ? 88 : 24, gap: 10 },
});
