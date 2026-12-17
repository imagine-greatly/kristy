import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { AppState, Platform } from 'react-native';

import { createAccount, type AccountUser } from './account';
import { native, storage } from './providers';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

// Register the live token provider before any tab's first request. Never wait
// for account restoration to render guest surfaces.
export const account = url && key ? createAccount(url, key, storage, native) : null;
if (!account) console.error('Missing ' + (!url ? 'EXPO_PUBLIC_SUPABASE_URL' : 'EXPO_PUBLIC_SUPABASE_ANON_KEY'));

const UserContext = createContext<AccountUser | null | undefined>(undefined);
export const useAccountUser = () => useContext(UserContext);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AccountUser | null>();

  useEffect(() => {
    if (!account) return;
    const unsubscribe = account.observe(setUser);
    // In a browser the SDK already observes tab visibility.
    if (Platform.OS === 'web') return unsubscribe;
    const change = (state: string) => {
      account.setActive(state === 'active').catch(() => console.warn('Could not check sign-in state'));
    };
    const listener = AppState.addEventListener('change', change);
    if (AppState.currentState) change(AppState.currentState);
    return () => {
      listener.remove();
      unsubscribe();
      void account.setActive(false);
    };
  }, []);

  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
}
