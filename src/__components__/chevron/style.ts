import {Appearance, StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  chevron_area: {
    width: 24,
    height: 60,
    alignContent: 'space-between',
    alignItems: 'center',
    justifyContent: 'center',
    // borderWidth: 1,
    // borderColor: Appearance.getColorScheme() === 'dark' ? '#ccc' : '#333',
  },
  chevron_top: {
    position: "absolute",
    // right: 16,
    // top: 20,
    marginBottom: 7,
    width: 12,
    height: 0,
    backgroundColor: "transparent",
    borderStyle: "solid",
    borderTopWidth: 2,
    borderTopColor: Appearance.getColorScheme() === 'dark' ? '#ccc' : '#333',
    transform: [{ rotate: "45deg" }],
  },
  chevron_bottom: {
    position: "absolute",
    // right: 16,
    // top: 29,
    marginTop: 7,
    width: 12,
    height: 0,
    backgroundColor: "transparent",
    borderStyle: "solid",
    borderTopWidth: 2,
    borderTopColor: Appearance.getColorScheme() === 'dark' ? '#ccc' : '#333',
    transform: [{ rotate: "-45deg" }],
  },
});

export default styles;