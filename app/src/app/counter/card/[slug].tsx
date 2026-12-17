import { useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import { counterAPI, type CounterCard } from '@/api/counter';
import { CounterCardView } from '@/components/counter/CounterCardView';
import { AskSkeleton, HairlineAction, WebBack, T, styles as partStyles } from '@/components/counter/parts';
import { palette, space } from '@/theme';

// kristy-ios CounterCardScreen: one card reached by slug, from a shortcut or a browse row.
// The retry and the first load are the same act, so they are the same code.
export default function CardScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const [card, setCard] = useState<CounterCard | null>(null);
  const [failed, setFailed] = useState(false);

  const reload = useCallback(async () => {
    setFailed(false);
    try {
      setCard(await counterAPI.card(slug));
    } catch {
      setFailed(true);
    }
  }, [slug]);

  useEffect(() => {
    reload();
  }, [reload]);

  return (
    <ScrollView style={styles.ground} contentContainerStyle={[styles.column, partStyles.webTop]}>
      <WebBack />
      {card ? (
        <CounterCardView card={card} />
      ) : failed ? (
        <>
          <T role="body">That one did not load.</T>
          <HairlineAction title="Try again" onPress={reload} testID="counter.card.retry" />
        </>
      ) : (
        <AskSkeleton />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  ground: { flex: 1, backgroundColor: palette.paper },
  column: { paddingHorizontal: space.l, paddingTop: space.s, paddingBottom: space.xl, gap: 16 },
});
