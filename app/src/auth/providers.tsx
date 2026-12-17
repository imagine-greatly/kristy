import type { Provider } from './account';

// Web uses Supabase's browser storage and email verification only. Metro
// selects providers.ios.tsx for the Keychain and the system provider buttons.
export const storage = undefined;
export const native = undefined;

export function ProviderButtons(_props: { busy: boolean; onPress: (name: Provider) => void }) {
  return null;
}
