import { RootStore, RootStoreInstance } from '@store/RootStore';
import { globalMiddleware } from '@store/globalMiddleware';
import { addMiddleware } from 'mobx-state-tree';
import { Env } from '@store/env.type';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const createRootStore = (): RootStoreInstance => {
  const env: Env = {
    asyncStorage: AsyncStorage,
  };

  const store = RootStore.create({}, env);

  addMiddleware(store, globalMiddleware);

  AsyncStorage.getItem('expenses-app-state')
    .then(data => {
      if (data) {
        try {
          const parsed = JSON.parse(data);
          store.hydrateFromStorage(parsed);
        } catch (e) {
          console.warn('Ошибка гидрации из сторы: ', e);
        }
      }
    })
    .catch(e => console.error('Ошибка гидрации: ', e));

  return store;
};
