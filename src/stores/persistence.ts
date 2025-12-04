import { IStateTreeNode } from 'mobx-state-tree';
import { persist } from 'mst-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const configurePersistence = <T extends IStateTreeNode>(
  name: string,
  store: T,
  options: Parameters<typeof persist>[2] = {},
) => {
  return persist(name, store, {
    storage: AsyncStorage,
    whitelist: [
      'profileStore.profile',
      'notificationsStore.notifications',
      'expensesStore.expenses',
      'cardsStore.cards',
    ],
    jsonify: true,
    ...options,
  });
};
