import { Notification } from '@local-types/store';
import { Instance, types } from 'mobx-state-tree';
import formatDateForGrouping from '@utils/formatDateForGrouping';
import mockNotifications from '@mocks/notifications';

export const NotificationModel = types.model('Notification', {
  id: types.identifier,
  type: types.enumeration(['payment', 'offer', 'security', 'system']),
  title: types.string,
  description: types.maybe(types.string),
  amount: types.maybe(types.number),
  currency: types.maybe(types.string),
  account: types.maybe(types.string),
  balance: types.maybe(types.string),
  date: types.Date,
  category: types.maybe(types.string),
  read: types.boolean,
  iconUrl: types.maybe(types.string),
});

export const NotificationsStore = types
  .model('NotificationsStore', {
    notifications: types.array(NotificationModel),
  })
  .views(self => ({
    get unreadCount() {
      return self.notifications.filter(n => !n.read).length;
    },
    getFiltered(category: string): Instance<typeof NotificationModel>[] {
      return self.notifications.filter(notif => {
        if (category === 'All') return true;
        if (category === 'Payments') return notif.category === 'Payments';
        if (category === 'System') return notif.type === 'security';
        if (category === 'Delivery') return notif.category === 'Delivery';
        if (category === 'Travel') return notif.category === 'Travel';
        return false;
      });
    },
    getGroupedByDate(filtered: Instance<typeof NotificationModel>[]) {
      const groups: Record<string, Instance<typeof NotificationModel>[]> = {};
      filtered.forEach(notif => {
        const dateStr = formatDateForGrouping(notif.date);
        if (!groups[dateStr]) {
          groups[dateStr] = [];
        }
        groups[dateStr].push(notif);
      });
      return groups;
    },
  }))
  .actions(self => ({
    addNotification(notification: Omit<Notification, 'id'>) {
      const newNotif = NotificationModel.create({
        ...notification,
        id: Math.random().toString(36).substr(2, 9),
      });
      self.notifications.push(newNotif);
    },
    markAsRead(id: string) {
      const notif = self.notifications.find(n => n.id === id);
      if (notif) notif.read = true;
    },
    clearAll() {
      self.notifications.clear();
    },
  }))
  .actions(self => ({
    afterCreate() {

      self.notifications.replace(mockNotifications.map(n => NotificationModel.create(n)));
    },
  }));
