import { Notification } from '@local-types/store';

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'payment',
    title: 'Received from Anna',
    amount: 110,
    currency: '$',
    account: 'Debit •• 4385',
    balance: '$4,098.12',
    date: new Date('2025-06-17T17:49:00'),
    category: 'Payments',
    read: false,
    iconUrl: 'https://i.pinimg.com/736x/73/54/8f/73548fbbacd01ca6a34321034d573bad.jpg',
  },
  {
    id: '2',
    type: 'offer',
    title: 'See our limited offer!',
    description: 'Would you like to visit new countries? Maybe it’s your time!',
    date: new Date('2025-06-16T23:08:00'),
    category: 'Travel',
    read: false,
  },
  {
    id: '3',
    type: 'payment',
    title: 'Sent to •• 2041',
    amount: -14.62,
    currency: '$',
    account: 'Debit •• 4385',
    balance: '$3,987.5',
    date: new Date('2025-06-16T06:18:00'),
    category: 'Payments',
    read: false,
  },
  {
    id: '4',
    type: 'security',
    title: 'New login into account',
    date: new Date('2025-03-24T15:44:00'),
    category: 'Security',
    read: false,
  },
];

export default mockNotifications;
