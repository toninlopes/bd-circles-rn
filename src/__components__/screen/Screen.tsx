import React from 'react';
import { View } from 'react-native';
import styles from './styles';

const Screen = ({children} : {children: React.ReactNode}) : React.ReactNode => {

  return (
    <View style={styles.container}>
      {children}
    </View>
  );
}

export default Screen;
