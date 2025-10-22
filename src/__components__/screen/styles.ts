import {Appearance, StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: Appearance.getColorScheme() === 'dark' ? '#000' : '#fff',
  },
});

export default styles;