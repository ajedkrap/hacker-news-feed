import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import OfflineBanner from './src/shared/components/OfflineBanner';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const App: React.FC = () => (
  <GestureHandlerRootView style={{ flex: 1 }}>
    <OfflineBanner />
    <AppNavigator />
  </GestureHandlerRootView>
);

export default App;
