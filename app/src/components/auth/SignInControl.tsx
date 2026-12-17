import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { account } from '@/auth/AuthProvider';
import type { Provider } from '@/auth/account';
import { failureMessage } from '@/auth/failures';
import { ProviderButtons } from '@/auth/providers';
import { buttons, palette, radius, space, type } from '@/theme';

type Stage = 'closed' | 'address' | 'code';
type Action = Provider | 'send' | 'resend' | 'verify';

export function SignInControl({ busy, setBusy }: { busy: boolean; setBusy: (value: boolean) => void }) {
  const [stage, setStage] = useState<Stage>(Platform.OS === 'web' ? 'address' : 'closed');
  const [address, setAddress] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const verifying = stage === 'code';
  const email = address.trim();
  const enabled = !busy && (verifying ? code.length === 6 : /^[^@\s]+@[^@\s]+$/.test(email));

  function edit(next: Stage) {
    setError(null);
    setCode('');
    setStage(next);
  }

  async function run(action: Action) {
    if (!account || busy) return;
    setBusy(true);
    setError(null);
    try {
      if (action === 'apple' || action === 'google') {
        await account.signIn(action);
      } else if (action === 'verify') {
        await account.verifyCode(email, code);
      } else {
        await account.sendCode(email);
        if (action === 'send') edit('code');
      }
    } catch (e) {
      if (action === 'verify') setCode('');
      const rail = action === 'apple' || action === 'google' ? action : 'email';
      setError(failureMessage(rail, e));
    } finally {
      setBusy(false);
    }
  }

  const submit = () => { if (enabled) void run(verifying ? 'verify' : 'send'); };
  return (
    <View style={styles.group}>
      <ProviderButtons busy={busy} onPress={run} />
      {Platform.OS === 'ios' && (
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ expanded: stage !== 'closed' }}
          testID="auth.email.door"
          disabled={busy}
          style={styles.quiet}
          onPress={() => edit(stage === 'closed' ? 'address' : 'closed')}>
          <Text style={styles.action}>Use email instead</Text>
          <Text style={[styles.action, stage !== 'closed' && styles.open]}>›</Text>
        </Pressable>
      )}
      {stage !== 'closed' && (
        <>
          <Text style={styles.note} testID={verifying ? 'auth.email.sent' : 'auth.email.note'}>
            {verifying ? 'Six digits sent to ' + email + '.' : 'Sign in the way you did before. A six-digit code, no password.'}
          </Text>
          <View style={styles.fieldRow}>
            <TextInput
              key={stage}
              testID={verifying ? 'auth.email.code' : 'auth.email.address'}
              accessibilityLabel={verifying ? 'Six-digit code' : 'Email address'}
              autoFocus
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete={verifying ? 'one-time-code' : 'email'}
              textContentType={verifying ? 'oneTimeCode' : 'emailAddress'}
              keyboardType={verifying ? 'number-pad' : 'email-address'}
              returnKeyType={verifying ? 'go' : 'send'}
              placeholder={verifying ? '123456' : 'you@example.com'}
              placeholderTextColor={palette.inkMuted}
              value={verifying ? code : address}
              onChangeText={verifying ? value => setCode(value.replace(/\D/g, '').slice(0, 6)) : setAddress}
              editable={!busy}
              onSubmitEditing={submit}
              style={styles.field}
            />
            <Pressable
              accessibilityRole="button"
              disabled={!enabled}
              testID={verifying ? 'auth.email.verify' : 'auth.email.send'}
              onPress={submit}
              style={[buttons.primarySmall.container, styles.submit, !enabled && buttons.disabled.container]}>
              <Text style={[type('button').style, enabled ? buttons.primarySmall.label : buttons.disabled.label]}>
                {busy ? '…' : verifying ? 'Go' : 'Send'}
              </Text>
            </Pressable>
          </View>
          {verifying && (
            <View style={styles.actions}>
              <Pressable accessibilityRole="button" disabled={busy} testID="auth.email.resend"
                style={styles.quiet} onPress={() => run('resend')}>
                <Text style={styles.action}>Send a new code</Text>
              </Pressable>
              <Pressable accessibilityRole="button" disabled={busy} testID="auth.email.changeAddress"
                style={styles.quiet} onPress={() => edit('address')}>
                <Text style={styles.action}>Use a different address</Text>
              </Pressable>
            </View>
          )}
        </>
      )}
      {error && <Text accessibilityRole="alert" testID="auth.error" style={[styles.note, styles.error]}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  group: { gap: space.m },
  quiet: { ...buttons.tertiary.container, alignSelf: 'center' },
  action: { ...type('caption').style, ...buttons.tertiary.label },
  open: { transform: [{ rotate: '90deg' }] },
  note: { ...type('caption').style, color: palette.inkMuted, textAlign: 'center', lineHeight: 21 },
  error: { color: palette.error },
  actions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', columnGap: 18 },
  fieldRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  field: {
    ...type('body').style, flex: 1, minWidth: 0, minHeight: 48, paddingHorizontal: 14, color: palette.ink,
    backgroundColor: palette.cardRaised, borderRadius: radius.control, borderColor: palette.ochre, borderWidth: 1,
  },
  submit: { width: 84 },
});
