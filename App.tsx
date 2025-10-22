import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { RootStack } from './src/__navigation__/RootStack';

const App = () => {
  return (
    <NavigationContainer>
      <RootStack />
    </NavigationContainer>
  );
}

export default App;
