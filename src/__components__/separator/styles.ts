import {Appearance, StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  separator: {
    borderColor: Appearance.getColorScheme() === 'dark' ? '#ccc' : '#444',
    borderWidth: StyleSheet.hairlineWidth,
    borderStyle: 'dashed',
  },
});

export default styles;