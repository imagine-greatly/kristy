import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { browseSectionID, counterAPI, type AisleBriefing, type CardRow, type CounterSection } from '@/api/counter';
import { CounterRule, HairlineAction, WebBack, Loading, SuggestionLine, T, styles as partStyles } from '@/components/counter/parts';
import { cachedSections, loadSections } from '@/components/counter/sections';
import { palette, space } from '@/theme';

// kristy-ios Surfaces/Counter/CounterSectionScreen.swift. A browse row is its title: the
// server's eyebrow, never reworded; home rows group under one "At home" eyebrow after the
// shelf rows. A section that does not cover something says so (thinNote).

const openCard = (slug: string) => router.push({ pathname: '/counter/card/[slug]', params: { slug } });

export default function SectionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const find = useCallback((all: CounterSection[] | null) => all?.find((s) => s.id === id) ?? null, [id]);
  const [section, setSection] = useState<CounterSection | null>(() => find(cachedSections()));
  const [failed, setFailed] = useState(false);
  const [aisles, setAisles] = useState<AisleBriefing[]>([]);

  const load = useCallback(async () => {
    setFailed(false);
    try {
      const found = find(await loadSections());
      if (found) setSection(found);
      else setFailed(true);
    } catch {
      setFailed(true);
    }
  }, [find]);

  useEffect(() => {
    if (!section) load();
  }, [section, load]);

  useEffect(() => {
    counterAPI.aisles().then(setAisles, () => setAisles([]));
  }, [id]);

  if (!section) {
    return (
      <ScrollView style={styles.ground} contentContainerStyle={[styles.column, partStyles.webTop]}>
      <WebBack />
        {failed ? (
          <>
            <T role="body">The sections did not load.</T>
            <HairlineAction title="Try again" onPress={load} />
          </>
        ) : (
          <Loading />
        )}
      </ScrollView>
    );
  }

  const shelf = section.cards.filter((r) => r.kind !== 'home');
  const home = section.cards.filter((r) => r.kind === 'home');

  return (
    <ScrollView style={styles.ground} contentContainerStyle={[styles.column, partStyles.webTop]}>
      <WebBack />
      <T role="pullQuote" color={palette.ink} accessibilityRole="header">
        {section.title}
      </T>
      {aisles
        .filter((a) => browseSectionID(a.section) === section.id)
        .map((a) => (
          <AisleBriefingView key={a.id} briefing={a} />
        ))}
      {section.blurb ? (
        <T role="body" color={palette.inkMuted}>
          {section.blurb}
        </T>
      ) : null}
      {section.shortcuts.length ? (
        <View>
          {section.shortcuts.map((s, i) => (
            <SuggestionLine key={s.id} text={s.q} ruledAbove={i > 0} onPress={() => openCard(s.id)} />
          ))}
        </View>
      ) : null}
      {shelf.length ? <RowList rows={shelf} /> : null}
      {home.length ? (
        <View style={{ gap: space.xs }}>
          <T role="eyebrow" color={palette.inkMuted} style={styles.eyebrow} accessibilityRole="header">
            At home
          </T>
          <RowList rows={home} />
        </View>
      ) : null}
      {section.thinNote ? <ThinNote note={section.thinNote} /> : null}
    </ScrollView>
  );
}

function RowList({ rows }: { rows: CardRow[] }) {
  return (
    <View>
      {rows.map((row, i) => {
        // No eyebrow: the headline is the title, never a blank row.
        const eyebrow = row.eyebrow?.trim() ? row.eyebrow : null;
        return (
          <View key={row.slug}>
            {i > 0 ? <CounterRule /> : null}
            <Pressable
              accessibilityRole="link"
              accessibilityLabel={eyebrow ? `${eyebrow}. ${row.headline}` : row.headline}
              testID={`counter.browse.${row.slug}`}
              onPress={() => openCard(row.slug)}
              style={styles.row}>
              <T role="bodyEmphasis" color={palette.ink}>
                {eyebrow ?? row.headline}
              </T>
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}

/** Folded behind its own hint; a tap shows the whole note (Swift copy, verbatim). */
function ThinNote({ note }: { note: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={note}
      accessibilityState={{ expanded: open }}
      accessibilityHint="Shows the full note"
      onPress={() => setOpen(!open)}
      style={styles.thinNote}>
      <View style={styles.thread} />
      <T role="body" style={styles.flex}>
        {open ? note : 'Shows the full note'}
      </T>
    </Pressable>
  );
}

/** ShopRuleCard as the section screen uses it: title eyebrow, the rule, three checks at rest. */
function AisleBriefingView({ briefing }: { briefing: AisleBriefing }) {
  const [expanded, setExpanded] = useState(false);
  const preview = 3;
  const checks = expanded ? briefing.checks : briefing.checks.slice(0, preview);
  return (
    <View style={styles.aisle} testID={`counter.aisle.${briefing.id}`}>
      <View style={styles.aisleHead}>
        <T role="eyebrow" color={palette.goldText} style={[styles.eyebrow, styles.flex]}>
          {briefing.title}
        </T>
        {briefing.checks.length > preview ? (
          <Pressable accessibilityRole="button" onPress={() => setExpanded(!expanded)} hitSlop={12}>
            <T role="eyebrow">{expanded ? 'Less' : 'More'}</T>
          </Pressable>
        ) : null}
      </View>
      <T role="voiceLine" color={palette.ink}>
        {briefing.rule}
      </T>
      {checks.map((c, i) => (
        <T key={i} role="body">
          {c}
        </T>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  ground: { flex: 1, backgroundColor: palette.paper },
  column: { paddingHorizontal: space.l, paddingBottom: space.xl, gap: space.l },
  flex: { flex: 1 },
  eyebrow: { textTransform: 'uppercase', letterSpacing: 0.8 },
  row: { minHeight: 44, paddingVertical: space.m, justifyContent: 'center' },
  thinNote: { flexDirection: 'row', gap: space.m, paddingTop: space.xs, minHeight: 44 },
  thread: { width: 1, backgroundColor: palette.ochre },
  aisle: { backgroundColor: palette.card, borderRadius: 4, padding: space.l, gap: space.s },
  aisleHead: { flexDirection: 'row', alignItems: 'baseline', gap: space.s },
});
