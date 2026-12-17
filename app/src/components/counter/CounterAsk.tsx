import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { APIFailure } from '@/api/client';
import { counterAPI, type CounterAskResponse } from '@/api/counter';
import { face, palette } from '@/theme';

import { CounterCardView } from './CounterCardView';
import { AskSkeleton, T } from './parts';

// kristy-ios Surfaces/Counter/CounterAsk.swift, the counter-index placement. The index is
// search only under the field (CS/CB): no seeds render here. The personalized read and its
// upsell are not rendered: the Counter is free and asks for nothing.

type State =
  | { tag: 'idle' }
  | { tag: 'loading' }
  | { tag: 'answered'; response: CounterAskResponse }
  | { tag: 'failed' };

export function CounterAsk({ onAnswerChange }: { onAnswerChange: (hasAnswer: boolean) => void }) {
  const [query, setQuery] = useState('');
  const [state, setState] = useState<State>({ tag: 'idle' });
  const loading = state.tag === 'loading';
  const canSubmit = query.trim().length > 0 && !loading;

  useEffect(() => onAnswerChange(state.tag === 'answered'), [state.tag, onAnswerChange]);

  // The question goes up exactly as typed: no client-side scope guess.
  async function submit() {
    const asked = query.trim();
    if (!asked || loading) return;
    setState({ tag: 'loading' });
    try {
      setState({ tag: 'answered', response: await counterAPI.ask(asked) });
    } catch (e) {
      // A rate limit answers in her voice and is rendered like any other answer.
      if (e instanceof APIFailure && e.error.kind === 'rateLimited' && e.error.message) {
        setState({ tag: 'answered', response: { outOfScope: true, line: e.error.message, card: null } });
      } else {
        setState({ tag: 'failed' });
      }
    }
  }

  return (
    <View style={styles.column}>
      <View style={styles.field}>
        <TextInput
          value={query}
          onChangeText={(text) => {
            setQuery(text);
            // Clearing the question returns to browsing.
            if (!text.trim()) setState({ tag: 'idle' });
          }}
          onSubmitEditing={submit}
          editable={!loading}
          placeholder="Wild or farmed salmon?"
          placeholderTextColor={palette.inkMuted}
          returnKeyType="search"
          accessibilityLabel="Ask the counter"
          style={styles.input}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: !canSubmit }}
          disabled={!canSubmit}
          onPress={submit}
          style={styles.ask}>
          <T role="label" color={canSubmit ? palette.green : palette.inkMuted} style={styles.askLabel}>
            {loading ? '…' : 'Ask'}
          </T>
        </Pressable>
      </View>

      {state.tag === 'loading' ? <AskSkeleton /> : null}
      {state.tag === 'answered' ? <CounterAnswer response={state.response} /> : null}
      {state.tag === 'failed' ? (
        <T role="deck" color={palette.inkMuted}>
          That did not go through. Try again.
        </T>
      ) : null}
    </View>
  );
}

/** Four outcomes, one component. The shopper is never told which machinery answered. */
export function CounterAnswer({ response }: { response: CounterAskResponse }) {
  return (
    <View style={styles.answer} testID="ask.answer">
      {/* The caveat is said BEFORE the card. */}
      {response.card && response.line ? <Spoken text={response.line} /> : null}
      {response.card ? (
        <CounterCardView card={response.card} />
      ) : (
        // An honest miss is the product: one line, rendered exactly like an answer.
        <Spoken text={response.line ?? 'No solid read on that one yet.'} />
      )}
    </View>
  );
}

function Spoken({ text }: { text: string }) {
  return (
    <T role="verdictHeadline" color={palette.ink}>
      {text}
    </T>
  );
}

const styles = StyleSheet.create({
  column: { gap: 16 },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderBottomWidth: 1.5,
    borderBottomColor: palette.green,
  },
  // Swift: Fraunces 400 italic 19. No italic cut ships, so the upright voice cut stands in.
  input: { flex: 1, minHeight: 48, fontFamily: face.voice, fontSize: 19, color: palette.ink },
  ask: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  askLabel: { fontFamily: face.uiSemibold, fontSize: 16 },
  answer: { gap: 14 },
});
