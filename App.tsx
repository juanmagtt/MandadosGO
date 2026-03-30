import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StoreProvider } from './src/state/store';
import RootNavigation from './src/navigation';

export default function App() {
  return (
    <StoreProvider>
      <StatusBar style="light" />
      <RootNavigation />
    </StoreProvider>
  );
}
