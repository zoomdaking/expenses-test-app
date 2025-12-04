import React, { FC, useCallback } from 'react';
import { ScrollView, Text, TouchableOpacity, View, Image, StyleSheet } from 'react-native';
import { TabsScreenProps } from '@local-types/navigation';
import { useNavigation } from '@react-navigation/native';
import { useStores } from '@store/StoreProvider';
import MastercardSvg from '@icons/MastercardSvg';
import ArrowRightSvg from '@icons/ArrowRightSvg';
import DeliverySvg from '@icons/DeliverySvg';
import ProfileSvg from '@icons/ProfileSvg';
import SupportSvg from '@icons/SupportSvg';
import BonusesSvg from '@icons/BonusesSvg';
import TravelSvg from '@icons/TravelSvg';
import currency from 'currency.js';
import styles from '@styles/main';
import QRSvg from '@icons/QRSvg';
import PlusSvg from '@icons/PlusSvg';
import colors from '@constants/colors';
import moment from 'moment/moment';

const MainScreen: FC<TabsScreenProps<'MainScreen'>> = () => {
  const { expensesStore, cardsStore, profileStore } = useStores();
  const navigation = useNavigation();

  const getColorByCategory = useCallback((c: string) => {
    switch (c) {
      case 'Money Transfer':
        return colors.status;
      case 'Food':
        return colors.primary;
      case 'Entertainment':
        return colors.toast;
      default:
        return colors.booked;
    }
  }, []);

  const goToNotifications = useCallback(() => {
    navigation.navigate('NotificationsScreen');
  }, [navigation]);

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.headerContainer}>
          <TouchableOpacity activeOpacity={0.65} style={styles.profileContainer} onPress={goToNotifications}>
            <View style={styles.profileIcon}>
              <ProfileSvg />
            </View>
            <Text style={styles.profilerText}>{profileStore.profile?.name}</Text>
            <ArrowRightSvg />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.65} style={styles.qrContainer}>
            <QRSvg />
          </TouchableOpacity>
        </View>

        <View style={styles.categoriesContainer}>
          <TouchableOpacity activeOpacity={0.65} style={styles.categoryContainer}>
            <TravelSvg />
            <Text style={styles.categoryText}>Travel</Text>
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.65} style={styles.categoryContainer}>
            <DeliverySvg />
            <Text style={styles.categoryText}>Delivery</Text>
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.65} style={styles.categoryContainer}>
            <BonusesSvg />
            <Text style={styles.categoryText}>Bonuses</Text>
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.65} style={styles.categoryContainer}>
            <SupportSvg />
            <Text style={styles.categoryText}>Support</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          contentContainerStyle={styles.cardsContainer}
          style={styles.cardsSubContainer}
          showsHorizontalScrollIndicator={false}
        >
          {cardsStore.cards.map((card) => (
            <View key={`card-${card.id}`} style={styles.cardItemContainer}>
              <Image
                resizeMode="cover"
                source={card.type === 'debit'
                  ? require('../../assets/debit.jpg')
                  : require('../../assets/virtual.jpg')}
                style={styles.image}
              />

              <View style={styles.cardContent}>
                <MastercardSvg />
                <Text style={styles.cardBalance}>{currency(card.balance).format()}</Text>
                <View style={styles.cardType}>
                  <Text style={styles.cardLast4}>{card.name}</Text>
                  <Text style={styles.cardLast4}>•• {card.last4}</Text>
                </View>
              </View>
            </View>
          ))}

          <TouchableOpacity activeOpacity={0.65} style={styles.addCard}>
            <PlusSvg />
          </TouchableOpacity>
        </ScrollView>

        <View style={styles.expensesContainer}>
          <View style={styles.expensesTextes}>
            <Text style={styles.expensesTitle}>Expenses in <Text style={styles.monthText}>June</Text></Text>
            <Text style={styles.expensesTitle}>
              {currency(expensesStore.totalExpensesLastMonth).format()}
            </Text>
          </View>

          <View style={styles.colorsContainer}>
            <View style={styles.colorItem1} />
            <View style={styles.colorItem2} />
            <View style={styles.colorItem3} />
            <View style={styles.colorItem4} />
          </View>
        </View>

        {Object.entries(expensesStore.groupedByDate).map(([date, items], index) => (
          <View key={`ent-${date}${index}`} style={styles.transactionContainer}>
            <Text style={styles.sectionTitle}>{date}</Text>
            <View style={styles.transactionsContainer}>
              {items.map(expense => (
                <View key={`exp-${expense.id}`} style={styles.transaction}>
                  <View>
                    <Image source={{ uri: expense.iconUrl }} style={styles.transactionIcon} />
                  </View>
                  <View style={styles.transactionTextView1}>
                    <View style={styles.transactionTextView2}>
                      <Text style={styles.transactionTopText}>{expense.name}</Text>
                      <Text style={styles.transactionTopText}>{expense.currency}{expense.amount}</Text>
                    </View>
                    <View style={styles.transactionTextView2}>
                      <View style={styles.transactionCategory}>
                        <View style={StyleSheet.flatten([
                          styles.transactionCategoryCircle,
                          { backgroundColor: getColorByCategory(expense.category) },
                        ])} />
                        <Text style={styles.transactionBotText}>{expense.category}</Text>
                      </View>
                      <Text style={styles.transactionBotText}>{moment(expense.date).format('MMM D, HH:mm')}</Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default MainScreen;
