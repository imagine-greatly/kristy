import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { counterAPI, VETTED_BRAND_NOTE, type CounterCard, type VettedBrand } from '@/api/counter';
import { palette, radius, space } from '@/theme';

import { CounterChecklist, CounterDepthDisclosure, CounterRule, GoldRule, T } from './parts';

// kristy-ios Surfaces/Counter/CounterCardView.swift. ONE card for every answer: curated,
// retrieved or generated, no AI styling. The order is the claim:
// eyebrow, headline, tier sentence, instead, do line, Kristy approved, delta, pick steps (open),
// one closed "Why". No tier chip exists to draw. Omitted in this piece: the cart pick (no cart
// yet) and the family-rule sheet (it carries a membership line; the Counter is free).

/** A rest-state line longer than this is reading, not an action: it goes behind Why. */
const LONG_FIELD = 280;
const short = (text: string | null) => (text && text.length <= LONG_FIELD ? text : null);

/** Kristy approved: name and the one-line why, authored order. Nothing when absent or home. */
export function VettedBrands({ brands }: { brands: VettedBrand[] | null }) {
  if (!brands) return null;
  return (
    <>
      <GoldRule />
      <View style={{ gap: space.s }} testID="card.brands">
        <T role="eyebrow" color={palette.goldText} style={styles.brandEyebrow} accessibilityRole="header">
          Kristy approved
        </T>
        {brands.map((brand, i) => (
          <View key={i} style={{ gap: space.s }}>
            {i > 0 ? <CounterRule /> : null}
            <View style={styles.brandRow} testID="card.brand">
              <T role="deckRowLead" color={palette.ink}>
                {brand.name}
              </T>
              <T role="body">{brand.why}</T>
            </View>
          </View>
        ))}
        <T role="caption" color={palette.inkMuted}>
          {VETTED_BRAND_NOTE}
        </T>
      </View>
    </>
  );
}

export function CounterCardView({ card }: { card: CounterCard }) {
  const [resolved, setResolved] = useState<CounterCard | null>(null);
  const [requesting, setRequesting] = useState(false);
  const shown = resolved ?? card;
  const isHome = shown.kind === 'home';

  const eyebrowText = isHome ? `At home · ${shown.eyebrow ?? shown.topic ?? ''}` : (shown.eyebrow ?? shown.topic ?? '');
  const longLines = [shown.instead, shown.doLine, shown.delta].filter(
    (l): l is string => !!l && l.length > LONG_FIELD,
  );
  const depthLoaded = resolved != null || !!shown.why || !!shown.lookFor?.length || !!shown.watchOut?.length;
  const hasReading =
    longLines.length > 0 || !!shown.why || !!shown.lookFor?.length || !!shown.watchOut?.length || !!shown.science;

  // Fetches the full card by slug. On failure nothing changes; the next tap retries.
  async function fullRead() {
    if (requesting || depthLoaded) return;
    setRequesting(true);
    try {
      setResolved(await counterAPI.cardFull(card.slug));
    } catch {
      // Swift: `try?`, silent; the control stays for another tap.
    } finally {
      setRequesting(false);
    }
  }

  const instead = short(shown.instead);
  const doLine = short(shown.doLine);
  const delta = short(shown.delta);

  return (
    <View style={styles.surface} testID="card.rendered">
      {eyebrowText ? (
        <T
          role="eyebrow"
          color={isHome ? palette.inkBody : palette.inkMuted}
          style={[styles.eyebrow, isHome && styles.homeEyebrow]}
          testID="card.eyebrow">
          {eyebrowText}
        </T>
      ) : null}
      <T role="verdictHeadline" color={palette.ink} accessibilityRole="header" testID="card.headline">
        {shown.headline}
      </T>
      {shown.tierNote ? (
        <T role="body" color={palette.inkMuted} testID="card.tierNote">
          {shown.tierNote}
        </T>
      ) : null}
      {instead ? <T role="body">{instead}</T> : null}
      {doLine ? (
        <>
          <GoldRule />
          <T role="uiLead">{doLine}</T>
        </>
      ) : null}
      {isHome ? null : <VettedBrands brands={shown.vettedBrands} />}
      {delta ? (
        <T role="body" testID="card.delta">
          {delta}
        </T>
      ) : null}
      {shown.pickSteps ? (
        <View style={{ gap: space.s }} testID="card.pickSteps">
          {shown.pickSteps.slice(0, 3).map((step, i) => (
            <View key={i} style={styles.step}>
              <T role="bodyEmphasis" color={palette.ink}>{`${i + 1}.`}</T>
              <T role="body" style={styles.flex}>
                {step}
              </T>
            </View>
          ))}
        </View>
      ) : null}
      <View>
        {hasReading ? (
          <CounterDepthDisclosure label="Why" testID="card.row.why">
            {longLines.map((line, i) => (
              <T key={`l${i}`} role="body">
                {line}
              </T>
            ))}
            {shown.why ? <T role="body">{shown.why}</T> : null}
            {shown.lookFor?.length ? (
              <>
                <T role="bodyEmphasis" color={palette.ink} style={styles.subhead} accessibilityRole="header">
                  What to look for
                </T>
                <CounterChecklist items={shown.lookFor} mark="✓" markColor={palette.ochre} />
              </>
            ) : null}
            {/* Its own group, always: a "watch out" filed under "look for" inverts the advice. */}
            {shown.watchOut?.length ? (
              <>
                <T role="bodyEmphasis" color={palette.ink} style={styles.subhead} accessibilityRole="header">
                  Watch out
                </T>
                <CounterChecklist items={shown.watchOut} mark="!" markColor={palette.orange} />
              </>
            ) : null}
            {shown.science ? (
              <T role="body" testID="card.science">
                {shown.science}
              </T>
            ) : null}
          </CounterDepthDisclosure>
        ) : null}
        {depthLoaded ? null : (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="The full read"
            disabled={requesting}
            onPress={fullRead}
            style={styles.fullRead}>
            <T role="label" color={palette.green}>
              The full read
            </T>
            <T role="caption" color={palette.green} style={styles.chevronDown}>
              ›
            </T>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  surface: { backgroundColor: palette.card, borderRadius: radius.card, padding: space.l, gap: space.m },
  flex: { flex: 1 },
  eyebrow: { textTransform: 'uppercase', letterSpacing: 0.8 },
  // Swift italicizes this; no italic Inter cut exists, and a synthesized one falls back on iOS.
  homeEyebrow: { letterSpacing: 1.1 },
  brandEyebrow: { textTransform: 'uppercase', letterSpacing: 0.8 },
  brandRow: { gap: space.xs, paddingVertical: space.xs },
  step: { flexDirection: 'row', gap: space.s, alignItems: 'baseline' },
  subhead: { paddingTop: space.xs },
  fullRead: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: space.s },
  chevronDown: { transform: [{ rotate: '90deg' }] },
});
