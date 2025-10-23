import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'react-native';
import { screenStyles, barStyle } from './styles';
import Posts from '../screen/posts/Posts';
import PostDetails from '../screen/postDetails/PostDetails';

const Stack = createNativeStackNavigator();

export const RootStack = () => {

  return (
    <>
      <StatusBar barStyle={barStyle} />
      <Stack.Navigator screenOptions={{
        ...screenStyles,
      }}>
        <Stack.Screen name="Home" component={Posts} />
        <Stack.Screen name="PostDetails" component={PostDetails} />
      </Stack.Navigator>
    </>
  );
}
