import {StyleSheet} from 'react-native';
import { EdgeInsets } from 'react-native-safe-area-context';

const styles = (safeAreaInsets: EdgeInsets) => ({
  ...StyleSheet.create({
    bottom: {
      height: safeAreaInsets?.bottom || 0,
      backgroundColor: 'transparent',
      color: 'transparent',
    },
  }),
});

export default styles;