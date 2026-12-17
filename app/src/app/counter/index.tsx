import { router } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { CounterSection } from '@/api/counter';
import { CounterAsk } from '@/components/counter/CounterAsk';
import { CounterEyebrow, CounterRule, GoldRule, HairlineAction, Loading, T } from '@/components/counter/parts';
import { loadSections } from '@/components/counter/sections';
import { palette, space } from '@/theme';

// kristy-ios Surfaces/Counter/CounterSurface.swift, CB (2026-10-08): the masthead and the ask
// on top, every section under, so a shopper can browse without asking. No "Start here", no
// seeds on the index. Everything here is free: no account, no meter, no ask for money.

type Load = { tag: 'loading' } | { tag: 'ready'; sections: CounterSection[] } | { tag: 'failed' };

export default function CounterIndex() {
  const [sections, setSections] = useState<Load>({ tag: 'loading' });
  const [answerOnScreen, setAnswerOnScreen] = useState(false);

  const load = useCallback(async () => {
    setSections({ tag: 'loading' });
    try {
      setSections({ tag: 'ready', sections: await loadSections() });
    } catch {
      setSections({ tag: 'failed' });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <SafeAreaView style={styles.ground} edges={['top']}>
      <ScrollView contentContainerStyle={styles.column} keyboardDismissMode="interactive" keyboardShouldPersistTaps="handled">
        <T role="surfaceTitle" color={palette.ink} accessibilityRole="header">
          Where the guidance comes from
        </T>
        <View style={styles.ask}>
          <CounterAsk onAnswerChange={setAnswerOnScreen} />
        </View>

        {/* Hidden while an answer is up: the shopper asked something specific. */}
        {answerOnScreen ? null : (
          <>
            <View style={styles.goldRule}>
              <GoldRule />
            </View>
            <CounterEyebrow>Browse the counter</CounterEyebrow>
            {sections.tag === 'loading' ? <Loading /> : null}
            {sections.tag === 'failed' ? (
              <>
                <T role="body">The sections did not load.</T>
                <HairlineAction title="Try again" onPress={load} testID="counter.sections.retry" />
              </>
            ) : null}
            {sections.tag === 'ready'
              ? sections.sections.map((section, i) => (
                  <View key={section.id}>
                    {i > 0 ? <CounterRule /> : null}
                    <SectionRow section={section} />
                  </View>
                ))
              : null}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function SectionRow({ section }: { section: CounterSection }) {
  const count = section.cards.length;
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={`${section.title}, ${count} topics`}
      testID={`counter.section.${section.id}`}
      onPress={() => router.push({ pathname: '/counter/section/[id]', params: { id: section.id } })}
      style={styles.sectionRow}>
      <T role="pullQuote" color={palette.ink} style={styles.flex}>
        {section.title}
      </T>
      <T role="caption" color={palette.inkMuted}>{`${count} topics`}</T>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  ground: { flex: 1, width: '100%', backgroundColor: palette.paper },
  // Web's tab bar floats over the top 64px; native's sits at the bottom.
  column: { paddingHorizontal: space.l, paddingTop: Platform.OS === 'web' ? 88 : 16, paddingBottom: space.xl },
  ask: { paddingTop: space.l },
  goldRule: { paddingTop: 28, paddingBottom: space.l },
  flex: { flex: 1 },
  sectionRow: {
    minHeight: 44,
    paddingVertical: space.s,
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: space.s,
  },
});
