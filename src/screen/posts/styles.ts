import {Appearance, StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  header: {
    fontSize: 24,
    color: Appearance.getColorScheme() === 'dark' ? '#fff' : '#000',
    textAlign: 'left',
    marginTop: 20,
  },
});

export default styles;