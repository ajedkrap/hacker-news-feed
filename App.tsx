import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import OfflineBanner from './src/shared/components/OfflineBanner';

const App: React.FC = () => {
  return (
    <>
      <OfflineBanner />
      <AppNavigator />
    </>
  );
};

export default App;
