export interface Notification {
  id: string;
  type: 'payment' | 'offer' | 'security' | 'system';
  title: string;
  description?: string;
  amount?: number;
  currency?: string;
  account?: string;
  balance?: string;
  date: Date;
  category?: string;
  read: boolean;
  iconUrl?: string;
}

export interface Expense {
  id: string;
  name: string;
  amount: number;
  currency: string;
  category: string;
  date: Date;
  iconUrl?: string;
}

export interface Profile {
  id: string;
  name: string;
}

export interface Card {
  id: string;
  type: 'debit' | 'virtual';
  balance: number;
  currency: string;
  last4: string;
  name?: string;
}
