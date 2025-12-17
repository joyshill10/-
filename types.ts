
export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  note: string;
  date: string;
  time: string;
}

export interface Budget {
  category: string;
  limit: number;
  month: string; // YYYY-MM
}

export type AppView = 'home' | 'transactions' | 'add' | 'report' | 'budget' | 'settings';

export type Language = 'bn' | 'en';
export type Theme = 'light' | 'dark';

export interface AppState {
  transactions: Transaction[];
  budgets: Budget[];
  language: Language;
  theme: Theme;
  currency: string;
  isLocked: boolean;
  pin: string | null;
}
