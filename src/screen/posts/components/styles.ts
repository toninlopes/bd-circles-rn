import {Appearance, StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  view: {
    flex: 1,
    flexDirection: 'row',
    minHeight: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    flex: 1,
    fontSize: 18,
    color: Appearance.getColorScheme() === 'dark' ? '#ccc' : '#333',
    marginHorizontal: 12,
  },
});

export default styles;