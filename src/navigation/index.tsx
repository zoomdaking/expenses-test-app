import React, { FC, useCallback } from 'react';
import { BottomTabNavigationOptions, createBottomTabNavigator, BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator, NativeStackNavigationOptions } from '@react-navigation/native-stack';
import { RootStackParamList, RootStackScreenProps, TabsParamList } from '@local-types/navigation';
import { Platform } from 'react-native';
import NotificationsScreen from '@screens/NotificationsScreen';
import InWorkScreen from '@screens/InWorkScreen';
import AnalyticsSvg from '@icons/AnalyticsSvg';
import PaymentsSvg from '@icons/PaymentsSvg';
import MainScreen from '@screens/MainScreen';
import HistorySvg from '@icons/HistorySvg';
import ChatsSvg from '@icons/ChatsSvg';
import HomeSvg from '@icons/HomeSvg';
import TabBar from '@components/TabBar';
import colors from '@constants/colors';

const Stack = createNativeStackNavigator<RootStackParamList>();
const TabNav = createBottomTabNavigator<TabsParamList>();

const screenOptions: NativeStackNavigationOptions = {
  headerShown: false,
  animation: Platform.OS === 'android' ? 'slide_from_right' : undefined,
} as const;

const hideHeader = {
  headerShown: false,
} as const;

const bottomTabNavOptions: BottomTabNavigationOptions = {
  headerShown: false,
  tabBarStyle: {
    paddingBottom: Platform.OS === 'ios' ? 10 : 0,
    paddingTop: Platform.OS === 'ios' ? 10 : 0,
    height: 57,
  },
  tabBarInactiveTintColor: colors.white,
  tabBarActiveTintColor: colors.primary,
  tabBarItemStyle: {
    marginTop: 10,
  },
} as const;

const Tabs: FC<RootStackScreenProps<'Tabs'>> = () => {
  const renderTabBar = useCallback((props: BottomTabBarProps) => (
    <TabBar {...props} />
  ), []);

  return (
    <TabNav.Navigator
      backBehavior="none"
      tabBar={renderTabBar}
      screenOptions={bottomTabNavOptions}
    >
      <TabNav.Screen
        name="MainScreen"
        component={MainScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => <HomeSvg color={color} />,
        }}
      />
      <TabNav.Screen
        name="PaymentsScreen"
        component={InWorkScreen}
        options={{
          tabBarLabel: 'Payments',
          tabBarIcon: ({ color }) => <PaymentsSvg color={color} />,
        }}
      />
      <TabNav.Screen
        name="HistoryScreen"
        component={InWorkScreen}
        options={{
          tabBarLabel: 'History',
          tabBarIcon: ({ color }) => <HistorySvg color={color} />,
        }}
      />
      <TabNav.Screen
        name="AnalyticsScreen"
        component={InWorkScreen}
        options={{
          tabBarLabel: 'Analytics',
          tabBarIcon: ({ color }) => <AnalyticsSvg color={color} />,
        }}
      />
      <TabNav.Screen
        name="ChatsScreen"
        component={InWorkScreen}
        options={{
          tabBarLabel: 'Chats',
          tabBarIcon: ({ color }) => <ChatsSvg color={color} />,
        }}
      />
    </TabNav.Navigator>
  );
};

const Navigation = () => {
  return (
    <Stack.Navigator
      initialRouteName="Tabs"
      screenOptions={screenOptions}
    >
      <Stack.Screen name="Tabs" component={Tabs} options={hideHeader} />
      <Stack.Screen name="NotificationsScreen" component={NotificationsScreen} options={hideHeader} />
    </Stack.Navigator>
  );
};

export default Navigation;
