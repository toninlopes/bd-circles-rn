import React from 'react';
import { View } from 'react-native';
import styles from './style';

const Chevron = () =>{
  return (
    <View style={styles.chevron_area}>
      <View style={styles.chevron_top} />
      <View style={styles.chevron_bottom} />
    </View>
  );
}

export default Chevron;