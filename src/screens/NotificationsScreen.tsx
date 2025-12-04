import React, { FC, useCallback, useMemo, useState } from 'react';
import { Text, View, ScrollView, Image, TouchableOpacity } from 'react-native';
import { RootStackScreenProps } from '@local-types/navigation';
import { useNavigation } from '@react-navigation/native';
import { useStores } from '@store/StoreProvider';
import SegmentedControl from '@components/SegmentedControl';
import ArrowLeftSvg from '@icons/ArrowLeftSvg';
import Payments2Svg from '@icons/Payments2Svg';
import Travel2Svg from '@icons/Travel2Svg';
import ReadAllSvg from '@icons/ReadAllSvg';
import ShieldSvg from '@icons/ShieldSvg';
import currency from 'currency.js';
import styles from '@styles/notifications';
import moment from 'moment';

const categories = ['All', 'Payments', 'System', 'Delivery', 'Travel'];

const NotificationsScreen: FC<RootStackScreenProps<'NotificationsScreen'>> = ({}) => {
  const [category, setCategory] = useState('All');
  const { notificationsStore } = useStores();
  const navigation = useNavigation();

  const filteredNotifications = useMemo(() => (
    notificationsStore.getFiltered(category)
  ), [category]);

  const groupedByDate = useMemo(() => (
    notificationsStore.getGroupedByDate(filteredNotifications)
  ), [filteredNotifications]);

  const onBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.65} style={styles.backButton} onPress={onBack}>
          <ArrowLeftSvg />
        </TouchableOpacity>

        <Text style={styles.title}>Notifications</Text>

        <TouchableOpacity activeOpacity={0.65} style={styles.backButton} onPress={onBack}>
          <ReadAllSvg />
        </TouchableOpacity>
      </View>

      <View style={styles.segmentedContainer}>
        <SegmentedControl
          options={categories}
          value={category}
          onValueChange={setCategory}
        />
      </View>

      <ScrollView style={styles.listContainer}>
        {Object.entries(groupedByDate).map(([date, items]) => (
          <View key={date}>
            <Text style={styles.sectionHeader}>{date}</Text>
            {items.map((notif) => (
              <View key={notif.id} style={styles.notificationItem}>
                {notif.iconUrl && (
                  <Image
                    source={{ uri: notif.iconUrl }}
                    style={styles.avatar}
                  />
                )}
                {(notif.category === 'Travel' && !notif.iconUrl) && (
                  <View style={styles.avatar}>
                    <Travel2Svg />
                  </View>
                )}
                {(notif.category === 'Payments' && !notif.iconUrl) && (
                  <View style={styles.avatar}>
                    <Payments2Svg />
                  </View>
                )}
                {(notif.category === 'Security' && !notif.iconUrl) && (
                  <View style={styles.avatar}>
                    <ShieldSvg />
                  </View>
                )}
                <View style={styles.sectionText}>
                  <View style={styles.notificationTop}>
                    <Text style={styles.notificationTitle}>{notif.title}</Text>
                  </View>
                  {notif.description && (
                    <View style={styles.descriptionView}>
                      <Text style={styles.account2}>
                        {notif.description}
                      </Text>
                    </View>
                  )}
                  {notif.amount && (
                    <Text style={styles.amount}>
                      {notif.amount > 0 ? '+' : ''}{currency(notif.amount).format()}
                    </Text>
                  )}
                  {notif.account && <Text style={styles.account1}>{notif.account}</Text>}
                  {notif.balance && <Text style={styles.account2}>{notif.balance}</Text>}
                  <Text style={styles.date}>
                    {moment(notif.date).format('MMM D, HH:mm')} · {notif.category}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default NotificationsScreen;
