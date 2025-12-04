import { StyleSheet } from 'react-native';
import colors from '@constants/colors';

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    height: 72,
    backgroundColor: colors.background,
    justifyContent: 'space-evenly',

    shadowColor: colors.white,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowRadius: 10,
    shadowOpacity: 0.15,
    elevation: 5,
  },
  text: {
    fontSize: 12,
    color: colors.white,
    marginTop: 6,
  },
  textActive: {
    fontSize: 12,
    color: colors.primary,
    marginTop: 6,
  },
  button: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default styles;
