import { GoogleSignin, GoogleSigninButton } from '@react-native-google-signin/google-signin';
import { requireNativeModule, uuid } from 'expo';
import * as Apple from 'expo-apple-authentication';
import * as SecureStore from 'expo-secure-store';
import { useEffect, useState } from 'react';

import { radius } from '@/theme';
import type { IdentityProvider, Provider } from './account';
import { chunkedStorage } from './storage';

export const storage = chunkedStorage(SecureStore);

function identity() {
  return requireNativeModule<{
    sha256(value: string): number[];
    googleToken(digest: string): Promise<string | null>;
  }>('KristyIdentity');
}

export const native: IdentityProvider = {
  nonce: () => uuid.v4() + uuid.v4(),
  sha256: raw => identity().sha256(raw),
  async authorize(provider, digest) {
    if (provider === 'google') {
      const token = await identity().googleToken(digest);
      return token ? { token } : null;
    }
    const result = await Apple.signInAsync({
      requestedScopes: [Apple.AppleAuthenticationScope.EMAIL],
      nonce: digest,
    });
    if (!result.identityToken) throw new Error('Missing Apple identity token');
    return { token: result.identityToken, appleUserID: result.user };
  },
  async isRevoked(id) {
    const state = await Apple.getCredentialStateAsync(id);
    return state === Apple.AppleAuthenticationCredentialState.REVOKED ||
      state === Apple.AppleAuthenticationCredentialState.NOT_FOUND;
  },
  async signOut() {
    await GoogleSignin.signOut();
  },
};

export function ProviderButtons({ busy, onPress }: { busy: boolean; onPress: (name: Provider) => void }) {
  const [available, setAvailable] = useState(false);
  useEffect(() => { Apple.isAvailableAsync().then(setAvailable, () => setAvailable(false)); }, []);
  return (
    <>
      {available && (
        <Apple.AppleAuthenticationButton
          testID="auth.appleButton"
          buttonType={Apple.AppleAuthenticationButtonType.CONTINUE}
          buttonStyle={Apple.AppleAuthenticationButtonStyle.BLACK}
          cornerRadius={radius.control}
          style={{ width: '100%', height: 50 }}
          accessibilityState={{ disabled: busy }}
          pointerEvents={busy ? 'none' : 'auto'}
          onPress={() => onPress('apple')}
        />
      )}
      <GoogleSigninButton
        testID="auth.googleButton"
        size={GoogleSigninButton.Size.Wide}
        color="light"
        style={{ width: '100%', height: 50 }}
        disabled={busy}
        onPress={() => onPress('google')}
      />
    </>
  );
}
