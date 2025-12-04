import { StyleSheet } from 'react-native';
import colors from '@constants/colors';

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 57,
  },
  backButton: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 24,
    width: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.white,
  },
  segmentedContainer: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: '600',
    color: '#888',
    textTransform: 'uppercase',
    marginTop: 20,
    marginBottom: 8,
  },
  notificationItem: {
    flexDirection: 'row',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    columnGap: 12,
  },
  sectionText: {
    flexDirection: 'column',
  },
  notificationTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  descriptionView: {
    paddingRight: 56,
  },
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 40,
    height: 40,
    borderRadius: 16,
  },
  notificationTitle: {
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0,
    color: colors.white,
  },
  amount: {
    fontSize: 21,
    fontWeight: '600',
    letterSpacing: 0,
    color: colors.primary,
  },
  account1: {
    fontSize: 14,
    color: colors.gray,
    marginTop: 6,
  },
  account2: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 6,
  },
  date: {
    fontSize: 12,
    color: colors.blur,
  },
});

export default styles;
