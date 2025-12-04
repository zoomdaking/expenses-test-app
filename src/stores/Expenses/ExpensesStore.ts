import { Instance, types } from 'mobx-state-tree';
import { Expense } from '@local-types/store';
import formatDateForGrouping from '@utils/formatDateForGrouping';
import mockExpenses from '@mocks/expenses';

export const ExpenseModel = types.model('Expense', {
  id: types.identifier,
  name: types.string,
  amount: types.number,
  currency: types.string,
  category: types.string,
  date: types.Date,
  iconUrl: types.maybe(types.string),
});

export const ExpensesStore = types
  .model('ExpensesStore', {
    expenses: types.array(ExpenseModel),
  })
  .views(self => ({
    get totalAmount() {
      return self.expenses.reduce((sum, e) => sum + e.amount, 0);
    },
    get totalExpensesLastMonth() {
      const now = new Date();
      const currentYear = now.getFullYear();

      return self.expenses
        .filter(expense => {
          const expenseMonth = expense.date.getMonth();
          const expenseYear = expense.date.getFullYear();
          return expenseYear === currentYear && expenseMonth === 5;
        })
        .reduce((sum, e) => sum + e.amount, 0);
    },
    get groupedByDate() {
      const groups: Record<string, Instance<typeof ExpenseModel>[]> = {};
      self.expenses.forEach(expense => {
        const dateStr = formatDateForGrouping(expense.date);
        if (!groups[dateStr]) {
          groups[dateStr] = [];
        }
        groups[dateStr].push(expense);
      });
      return groups;
    },
  }))
  .actions(self => ({
    addExpense(expense: Omit<Expense, 'id'>) {
      const newExpense = ExpenseModel.create({
        ...expense,
        id: Math.random().toString(36).substr(2, 9),
      });
      self.expenses.push(newExpense);
    },
    removeExpense(id: string) {
      const index = self.expenses.findIndex(e => e.id === id);
      if (index !== -1) self.expenses.splice(index, 1);
    },
  }))
  .actions(self => ({
    afterCreate() {
      self.expenses.replace(mockExpenses.map(e => ExpenseModel.create(e)));
    },
  }));
