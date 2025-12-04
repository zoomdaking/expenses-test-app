import { StyleSheet } from 'react-native';
import colors from '@constants/colors';

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
    rowGap: 24,
  },
  headerContainer: {
    height: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  profileContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  profileIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 36,
    width: 36,
    marginRight: 4,
  },
  profilerText: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.white,
  },
  qrContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
    width: 40,
  },

  categoriesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 23.5,
  },
  categoryContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 64,
    width: 64,
  },
  categoryText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '500',
    marginTop: 8,
  },

  cardsContainer: {
    flex: 1,
    height: 98,
    flexDirection: 'row',
    columnGap: 8,
    paddingHorizontal: 16,
  },
  cardsSubContainer: {
    flexGrow: 0,
  },
  cardItemContainer: {
    position: 'relative',
    width: 142,
    height: 98,
    borderRadius: 16,
    overflow: 'hidden',
  },
  image: {
    position: 'absolute',
    width: '160%',
    height: '100%',
  },
  cardContent: {
    padding: 12,
  },
  cardType: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  addCard: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.dark,
    flex: 1,
    borderRadius: 16,
  },
  cardBalance: {
    color: colors.white,
    fontWeight: '600',
    fontSize: 18,
    letterSpacing: 0,
    marginTop: 13,
    marginBottom: 5,
  },
  cardLast4: {
    color: colors.white,
    fontWeight: '400',
    fontSize: 14,
    letterSpacing: 0,
  },

  expensesContainer: {
    paddingHorizontal: 16,
    rowGap: 16,
  },
  expensesTextes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  expensesTitle: {
    color: colors.white,
    fontSize: 21,
    fontWeight: '500',
    letterSpacing: 0,
  },
  monthText: {
    color: colors.primary,
  },
  priceText: {
    fontSize: 18,
    fontWeight: '400',
    color: colors.gray,
    letterSpacing: 0,
  },
  colorsContainer: {
    flexDirection: 'row',
    columnGap: 2,
  },
  colorItem1: {
    backgroundColor: colors.status,
    borderRadius: 3,
    height: 8,
    flex: 0.4,
  },
  colorItem2: {
    backgroundColor: colors.primary,
    borderRadius: 3,
    height: 8,
    flex: 0.25,
  },
  colorItem3: {
    backgroundColor: colors.toast,
    borderRadius: 3,
    height: 8,
    flex: 0.2,
  },
  colorItem4: {
    backgroundColor: colors.booked,
    borderRadius: 3,
    height: 8,
    flex: 0.15,
  },

  transactionContainer: {
    paddingHorizontal: 16,
  },
  sectionTitle: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0,
    marginTop: 8,
    marginBottom: 10,
  },
  transactionsContainer: {
    rowGap: 24,
  },
  transaction: {
    flexDirection: 'row',
    backgroundColor: colors.dark,
    padding: 16,
    borderRadius: 8,
    columnGap: 12,
  },
  transactionIcon: {
    height: 36,
    width: 36,
    borderRadius: 12,
  },
  transactionCategory: {
    flexDirection: 'row',
    columnGap: 5.5,
    alignItems: 'center',
  },
  transactionCategoryCircle: {
    height: 6,
    width: 6,
    borderRadius: 90,
  },
  transactionTextView1: {
    flex: 1,
    rowGap: 4,
    flexDirection: 'column',
  },
  transactionTextView2: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  transactionTopText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0,
  },
  transactionBotText: {
    color: colors.message,
    fontSize: 14,
    fontWeight: '400',
    letterSpacing: 0,
  },
});

export default styles;
