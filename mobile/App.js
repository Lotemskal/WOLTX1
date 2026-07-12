import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { AuthProvider } from './src/context/AuthContext';
import AppNavigation from './src/navigation/AppNavigation';
import { colors } from './src/theme';
import { CartProvider } from './src/context/CartContext';
import { PreferencesProvider } from './src/context/PreferencesContext';

export default function App() {
  return (
    <SafeAreaProvider><PreferencesProvider><AuthProvider>
        <CartProvider>
          <NavigationContainer theme={{ ...DefaultTheme, colors: { ...DefaultTheme.colors, primary: colors.primary, background: colors.background, card: colors.surface, text: colors.text, border: colors.border, notification: colors.error } }}>
            <AppNavigation />
            <StatusBar style="dark" backgroundColor={colors.background} />
          </NavigationContainer>
        </CartProvider>
      </AuthProvider></PreferencesProvider></SafeAreaProvider>
  );
}

