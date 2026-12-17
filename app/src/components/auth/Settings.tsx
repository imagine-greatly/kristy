import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Linking, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { refusalLine } from '@/api/client';
import { account, useAccountUser } from '@/auth/AuthProvider';
import { confirmed } from '@/auth/account';
import { buttons, eyebrowCase, palette, radius, space, type } from '@/theme';
import { SignInControl } from './SignInControl';

export function SettingsButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Pressable
        testID="haul.settings"
        accessibilityRole="button"
        accessibilityLabel="Settings"
        onPress={() => setOpen(true)}
        style={styles.trailing}>
        {Platform.OS === 'ios'
          ? <SymbolView name="gearshape" size={17} tintColor={palette.ochre} />
          : <Text style={styles.action}>Settings</Text>}
      </Pressable>
      {open && <Settings onClose={() => setOpen(false)} />}
    </>
  );
}

type BusyProps = { busy: boolean; setBusy: (value: boolean) => void };

function Settings({ onClose }: { onClose: () => void }) {
  const user = useAccountUser();
  const [busy, setBusy] = useState(false);
  const close = () => { if (!busy) onClose(); };

  return (
    <Modal animationType="slide" presentationStyle="pageSheet" onRequestClose={close}>
      <SafeAreaProvider style={styles.paper}>
        <SafeAreaView style={styles.paper}>
          <View style={styles.header}>
            <Text accessibilityRole="header" style={styles.title}>Settings</Text>
            <Pressable accessibilityRole="button" testID="settings.done" disabled={busy}
              style={styles.trailing} onPress={close}>
              <Text style={styles.action}>Done</Text>
            </Pressable>
          </View>
          <ScrollView automaticallyAdjustKeyboardInsets keyboardShouldPersistTaps="handled" contentContainerStyle={styles.column}>
            {!account ? (
              <Text style={styles.error}>Sign-in isn't set up for this app yet.</Text>
            ) : user === undefined ? (
              <Text style={styles.body}>Loading…</Text>
            ) : user ? (
              <AccountRows key={user.id} email={user.email} busy={busy} setBusy={setBusy} />
            ) : (
              <GuestRows busy={busy} setBusy={setBusy} />
            )}
            <Text style={styles.legal}>
              {!user && 'By continuing you agree to the '}
              <Text accessibilityRole="link" style={styles.link} testID="auth.terms"
                onPress={() => Linking.openURL('https://kristyapproved.com/terms')}>Terms</Text>
              {' and '}
              <Text accessibilityRole="link" style={styles.link} testID="auth.privacy"
                onPress={() => Linking.openURL('https://kristyapproved.com/privacy')}>Privacy Policy</Text>.
            </Text>
          </ScrollView>
        </SafeAreaView>
      </SafeAreaProvider>
    </Modal>
  );
}

function GuestRows(props: BusyProps) {
  const [open, setOpen] = useState(false);
  if (open) {
    return (
      <View style={styles.group}>
        <Text accessibilityRole="header" style={styles.heading}>Sign in</Text>
        <SignInControl {...props} />
      </View>
    );
  }
  return (
    <View style={styles.card}>
      <Text accessibilityRole="header" style={styles.label}>Membership</Text>
      <View style={styles.row}>
        <Text style={[styles.body, styles.grow]}>Free plan</Text>
        <Pressable accessibilityRole="button" testID="membership.seePlans"
          style={buttons.secondary.container} onPress={() => setOpen(true)}>
          <Text style={styles.button}>Sign in</Text>
        </Pressable>
      </View>
    </View>
  );
}

function AccountRows({ email, busy, setBusy }: BusyProps & { email?: string }) {
  const [signingOut, setSigningOut] = useState(false);
  const [signOutFailed, setSignOutFailed] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [typed, setTyped] = useState('');
  const [failure, setFailure] = useState<string | null>(null);
  const disabled = busy || signingOut;
  const armed = confirmed(typed) && !disabled;

  async function signOut() {
    if (disabled || !account) return;
    setSigningOut(true);
    setSignOutFailed(false);
    try {
      await account.signOut();
    } catch {
      setSignOutFailed(true);
    } finally {
      setSigningOut(false);
    }
  }

  async function remove() {
    if (!armed || !account) return;
    setBusy(true);
    setFailure(null);
    try {
      await account.deleteAccount(typed);
    } catch (e) {
      setFailure(refusalLine(e) ?? 'Could not delete your account. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <View style={styles.rows}>
        {email && (
          <View style={styles.email}>
            <Text testID="settings.email" numberOfLines={1} ellipsizeMode="middle" style={styles.body}>{email}</Text>
          </View>
        )}
        <Pressable accessibilityRole="button" testID="settings.signOut" disabled={disabled}
          style={styles.signOut} onPress={signOut}>
          <Text style={styles.signOutText}>{signingOut ? '…' : 'Sign out'}</Text>
        </Pressable>
        {signOutFailed && <Text accessibilityRole="alert" style={styles.error}>Please try again.</Text>}
      </View>
      <View style={[styles.card, styles.danger]}>
        <Text accessibilityRole="header" style={styles.label}>Account</Text>
        {!revealed ? (
          <Pressable testID="settings.deleteReveal" accessibilityRole="button" disabled={disabled}
            style={[buttons.secondary.container, styles.danger]} onPress={() => setRevealed(true)}>
            <Text style={[styles.button, styles.dangerLabel]}>Delete account</Text>
          </Pressable>
        ) : (
          <>
            <Text style={styles.body} testID="settings.deleteCopy">
              This permanently deletes your account and all your data — your lists, hauls, scans, chats, and preferences. This can't be undone. Type delete to confirm.
            </Text>
            <TextInput
              testID="settings.deleteField"
              accessibilityLabel="Type delete to confirm"
              autoCapitalize="none"
              autoCorrect={false}
              placeholder="delete"
              placeholderTextColor={palette.inkMuted}
              value={typed}
              onChangeText={setTyped}
              editable={!disabled}
              style={styles.field}
            />
            {failure && <Text testID="settings.deleteError" accessibilityRole="alert" style={styles.error}>{failure}</Text>}
            <View style={styles.row}>
              <Pressable accessibilityRole="button" testID="settings.deleteCancel" disabled={disabled}
                style={buttons.secondary.container}
                onPress={() => { setTyped(''); setFailure(null); setRevealed(false); }}>
                <Text style={styles.button}>Cancel</Text>
              </Pressable>
              <Pressable accessibilityRole="button" testID="settings.deleteConfirm" disabled={!armed}
                onPress={remove}
                style={[buttons.secondary.container, styles.grow, armed ? styles.danger : buttons.disabled.container]}>
                <Text style={[styles.button, armed ? styles.dangerLabel : buttons.disabled.label]}>
                  {busy ? 'Deleting…' : 'Delete forever'}
                </Text>
              </Pressable>
            </View>
          </>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  paper: { flex: 1, backgroundColor: palette.paper },
  header: { minHeight: 56, paddingHorizontal: space.l, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end' },
  title: { ...type('label').style, color: palette.ink, position: 'absolute', left: 80, right: 80, textAlign: 'center' },
  trailing: { minWidth: 44, minHeight: 44, alignItems: 'flex-end', justifyContent: 'center' },
  action: { ...type('button').style, color: palette.ochre },
  column: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: space.l, paddingBottom: 40, gap: 24 },
  group: { gap: space.l },
  heading: { ...type('surfaceTitle').style, color: palette.ink },
  label: { ...type('eyebrow').style, ...eyebrowCase, color: palette.goldText },
  body: { ...type('body').style, color: palette.inkBody, lineHeight: 22 },
  button: { ...type('label').style, color: palette.ink, textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  grow: { flex: 1 },
  rows: { backgroundColor: palette.card, borderRadius: radius.control, paddingHorizontal: 16 },
  email: { minHeight: 44, justifyContent: 'center', borderBottomColor: palette.rule, borderBottomWidth: 1 },
  signOut: { minHeight: 44, justifyContent: 'center' },
  signOutText: { ...type('body').style, color: palette.ink },
  card: { backgroundColor: palette.card, borderRadius: radius.card, padding: 16, gap: space.m },
  danger: { borderWidth: 1, borderColor: palette.dangerBorder },
  dangerLabel: { color: palette.danger },
  field: {
    ...type('body').style, color: palette.ink, backgroundColor: palette.cardRaised, minHeight: 44,
    paddingHorizontal: space.m, borderColor: palette.rule, borderWidth: 1, borderRadius: radius.control,
  },
  error: { ...type('caption').style, color: palette.error },
  legal: { ...type('caption').style, color: palette.inkBody, lineHeight: 22, textAlign: 'center' },
  link: { color: palette.ochre, textDecorationLine: 'underline' },
});
