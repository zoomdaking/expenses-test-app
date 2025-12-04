import { Card } from '@local-types/store';

const mockCards: Card[] = [
  {
    id: 'card_1',
    type: 'debit',
    balance: 4098.12,
    currency: '$',
    last4: '4385',
    name: 'Debit',
  },
  {
    id: 'card_2',
    type: 'virtual',
    balance: 14.71,
    currency: '$',
    last4: '9081',
    name: 'Virtual',
  },
];

export default mockCards;
