import { types, Instance, SnapshotIn, SnapshotOut } from 'mobx-state-tree';
import { NotificationsStore } from '@store/Notifications/NotificationsStore';
import { ExpensesStore } from '@store/Expenses/ExpensesStore';
import { ProfileStore } from '@store/Profile/ProfileStore';
import { CardsStore } from '@store/Cards/CardsStore';

export const RootStore = types
  .model('RootStore', {
    profileStore: types.optional(ProfileStore, {}),
    notificationsStore: types.optional(NotificationsStore, {}),
    expensesStore: types.optional(ExpensesStore, {}),
    cardsStore: types.optional(CardsStore, {}),
  })
  .views(self => ({
    get hydrated() {
      return true;
    },
  }))
  .views(self => ({
    get ready() {
      return self.hydrated;
    },
  }))
  .actions(self => ({
    logout() {
      self.profileStore.clearProfile();
      self.notificationsStore.clearAll();
      self.expensesStore.expenses.clear();
      self.cardsStore.cards.clear();
    },
  }));

export type RootStoreType = Instance<typeof RootStore>;
export interface RootStoreInstance extends Instance<typeof RootStore> {}
export interface RootStoreSnapshotIn extends SnapshotIn<typeof RootStore> {}
export interface RootStoreSnapshotOut extends SnapshotOut<typeof RootStore> {}
