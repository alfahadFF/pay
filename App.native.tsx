import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { LanguageProvider } from './src/context/LanguageContext';
import { NotificationProvider } from './src/context/NotificationContext';
import { CurrencyProvider } from './src/context/CurrencyContext';
import { CountryProvider } from './src/context/CountryContext';
import AppNavigator from './src/navigation/AppNavigator';
import { initializeNotifications } from './src/services/NotificationService';

// Initialize notifications
initializeNotifications();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <LanguageProvider>
          <NotificationProvider>
            <CurrencyProvider>
              <CountryProvider>
                <NavigationContainer>
                  <AppNavigator />
                  <StatusBar style="auto" />
                </NavigationContainer>
              </CountryProvider>
            </CurrencyProvider>
          </NotificationProvider>
        </LanguageProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}