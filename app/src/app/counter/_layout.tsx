import { Stack } from 'expo-router';
import { Platform } from 'react-native';

import { palette } from '@/theme';

// Three screens in one stack: INDEX, SECTION, CARD (CounterSurface.swift). The index carries
// no title; pushed screens show only the back control on paper. Web hides the header, which
// would sit under its floating tab bar, and the screens draw WebBack instead.
export default function CounterLayout() {
  return (
    <Stack
      screenOptions={{
        title: '',
        headerShown: Platform.OS !== 'web',
        headerShadowVisible: false,
        headerBackButtonDisplayMode: 'minimal',
        headerTintColor: palette.ink,
        headerStyle: { backgroundColor: palette.paper },
        contentStyle: { backgroundColor: palette.paper },
      }}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
    </Stack>
  );
}
