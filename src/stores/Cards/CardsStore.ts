import { types } from 'mobx-state-tree';
import mockCards from '@mocks/cards';

export const CardModel = types.model('Card', {
  id: types.identifier,
  type: types.enumeration(['debit', 'virtual']),
  balance: types.number,
  currency: types.string,
  last4: types.string,
  name: types.maybe(types.string),
});

export const CardsStore = types
  .model('CardsStore', {
    cards: types.array(CardModel),
  })
  .views(self => ({
    get totalBalance() {
      return self.cards.reduce((sum, card) => sum + card.balance, 0);
    },
    get debitCard() {
      return self.cards.find(card => card.type === 'debit');
    },
    get virtualCard() {
      return self.cards.find(card => card.type === 'virtual');
    },
  }))
  .actions(self => ({
    addCard(card: any) {
      self.cards.push(CardModel.create(card));
    },
  }))
  .actions(self => ({
    afterCreate() {
      self.cards.replace(mockCards.map(c => CardModel.create(c)));
    },
  }));
