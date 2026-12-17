import { useFonts } from 'expo-font';
import { NativeTabs } from 'expo-router/native-tabs';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform } from 'react-native';

import { AuthProvider } from '@/auth/AuthProvider';
import { palette } from '@/theme';
import { webFonts } from '@/theme/fonts';

SplashScreen.preventAutoHideAsync();

// THE ONE STACK (kristy-ios App/RootView.swift): four equal tabs, Home, Scan, Counter, Haul.
// Scan and Counter are identical in weight; no centre button, no badge, no cart tab.
// Icons are the Swift ones: SF Symbols, plus the HaulTab template image from the asset catalog.
export default function RootLayout() {
  // Native embeds the cuts at build time (expo-font config plugin); web loads them here.
  const [loaded, error] = useFonts(Platform.OS === 'web' ? webFonts : {});
  const ready = loaded || error != null;

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;

  return (
    <AuthProvider>
      <StatusBar style="dark" />
      {/* The active tab is green, never gold (paper.md section 7). */}
      <NativeTabs
        tintColor={palette.green}
        // Web only: its default tab pill is dark grey. Native keeps the system bar, as Swift did.
        {...(Platform.OS === 'web'
          ? { backgroundColor: palette.card, indicatorColor: palette.tint, labelStyle: { color: palette.ink } }
          : {})}>
        <NativeTabs.Trigger name="index">
          <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf="house" />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="scan">
          <NativeTabs.Trigger.Label>Scan</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf="barcode.viewfinder" />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="counter">
          <NativeTabs.Trigger.Label>Counter</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf="basket" />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="haul">
          <NativeTabs.Trigger.Label>Haul</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            src={require('../../assets/images/haul-tab.png')}
            renderingMode="template"
          />
        </NativeTabs.Trigger>
      </NativeTabs>
    </AuthProvider>
  );
}
