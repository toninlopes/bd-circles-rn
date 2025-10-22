import {Appearance, StatusBarStyle, StyleSheet} from 'react-native';

const screenStyles = StyleSheet.create({
  headerStyle: {
    backgroundColor: Appearance.getColorScheme() === 'dark' ? '#000' : '#fff',
  },
  headerTitleStyle: {
    color: Appearance.getColorScheme() === 'dark' ? '#fff' : '#000',
  }
});


const barStyle: StatusBarStyle =
  Appearance.getColorScheme() === 'dark'
    ? 'light-content'
    : 'dark-content';

export { screenStyles, barStyle };