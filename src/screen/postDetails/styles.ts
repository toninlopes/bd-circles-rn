import { StyleSheet, Appearance } from "react-native";


const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 12,
    color: Appearance.getColorScheme() === 'dark' ? '#fff' : '#000',
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: Appearance.getColorScheme() === 'dark' ? '#fff' : '#000',
  },
  error: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: 'bold',
    marginVertical: 12,
    color: 'red',
  },
});

export default styles;