import React, { FC, useCallback, useMemo } from 'react';
import type { NavigationHelpers, ParamListBase, TabNavigationState } from '@react-navigation/native';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BottomTabBarProps, BottomTabNavigationEventMap } from '@react-navigation/bottom-tabs/src/types';
import type { BottomTabDescriptorMap } from '@react-navigation/bottom-tabs/lib/typescript/src/types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { observer } from 'mobx-react-lite';
import colors from '@constants/colors';
import styles from '@styles/tab-bar';

interface IProps {
  isFocused: boolean;
  route: TabNavigationState<ParamListBase>['routes'][number],
  descriptors: BottomTabDescriptorMap,
  navigation: NavigationHelpers<ParamListBase, BottomTabNavigationEventMap>;
}

const TabBarItem: FC<IProps> = (
  {
    isFocused,
    route,
    descriptors,
    navigation,
  },
) => {
  const { options } = descriptors[route.key];

  const label = options.tabBarLabel !== undefined
    ? options.tabBarLabel
    : options.title !== undefined
      ? options.title
      : route.name;

  const onPress = useCallback(() => {
    const event = navigation.emit({
      type: 'tabPress',
      target: route.key,
      canPreventDefault: true,
    });

    if (!isFocused && !event.defaultPrevented) {
      navigation.navigate({
        name: route.name,
        merge: true,
        params: undefined,
      });
    }
  }, [isFocused, route.key, route.name, navigation]);

  const accessibilityState = useMemo(() => ({
    selected: isFocused,
  }), [isFocused]);

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityState={accessibilityState}
      accessibilityLabel={options.tabBarAccessibilityLabel}
      onPress={onPress}
      style={styles.button}
      key={route.key}
    >
      {!!options.tabBarIcon && options.tabBarIcon({
        focused: isFocused,
        color: isFocused ? colors.primary : colors.white,
        size: 20,
      })}
      <Text
        style={StyleSheet.flatten([
          styles.text,
          isFocused && styles.textActive,
        ])}
      >
        {<>{label}</>}
      </Text>
    </TouchableOpacity>
  );
};

const TabBar: FC<BottomTabBarProps> = (
  {
    state,
    descriptors,
    navigation,
  },
) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={StyleSheet.flatten([styles.root, {
        paddingBottom: Platform.OS === 'android' ? insets.bottom : 10,
        height: Platform.OS === 'android' ? styles.root.height + insets.bottom : styles.root.height,
      }])}
    >
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;

        return (
          <TabBarItem
            key={route.key}
            isFocused={isFocused}
            route={route}
            descriptors={descriptors}
            navigation={navigation}
          />
        );
      })}
    </View>
  );
};

export default observer(TabBar);
