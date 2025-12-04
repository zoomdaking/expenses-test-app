import { Expense } from '@local-types/store';

const mockExpenses: Expense[] = [
  {
    id: '1',
    name: 'Matthew Billson',
    amount: 56.19,
    currency: '$',
    category: 'Money Transfer',
    date: new Date('2025-06-09T12:08:00'),
    iconUrl: 'https://assets.skool.com/f/b6f623a57da4439b866281e538720375/019d56afe21140219f185dffd55defb683f89f6e0e1c46f1b44881c6c18426f2-sm.jpg',
  },
  {
    id: '2',
    name: 'Starbucks',
    amount: 122.47,
    currency: '$',
    category: 'Food',
    date: new Date('2025-06-08T19:21:00'),
    iconUrl: 'https://img.icons8.com/?size=100&id=36633&format=png&color=000000',
  },
  {
    id: '3',
    name: 'Netflix',
    amount: 13.17,
    currency: '$',
    category: 'Entertainment',
    date: new Date('2025-06-08T08:53:00'),
    iconUrl: 'https://img.icons8.com/?size=100&id=yPOgUFWHVx7X&format=png&color=000000',
  },
];

export default mockExpenses;
