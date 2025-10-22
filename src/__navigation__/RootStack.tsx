// In App.js in a new project

import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar, View } from 'react-native';
import { screenStyles, barStyle } from './styles';

const Stack = createNativeStackNavigator();

export const RootStack = () => {

  return (
    <>
      <StatusBar barStyle={barStyle} />
      <Stack.Navigator screenOptions={{
        ...screenStyles,
      }}>
        <Stack.Screen name="Home" component={View} />
        <Stack.Screen name="PostDetail" component={View} />
      </Stack.Navigator>
    </>
  );
}
