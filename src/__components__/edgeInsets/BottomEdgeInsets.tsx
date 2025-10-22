
import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import styles from './styles';

const BottomEdgeInsets = () => {
  const safeAreaInsets = useSafeAreaInsets();
  return (
    <View style={styles(safeAreaInsets).bottom} />
  );
}

export default BottomEdgeInsets;