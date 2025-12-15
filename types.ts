export interface User {
  id: string; // Google Auth UID
  name: string;
  email: string;
  avatarUrl?: string;
  createdAt: string; // ISO String
}

export interface Split {
  userId: string;
  amount: number;
}

export type ExpenseType = 'EXPENSE' | 'SETTLEMENT';

export interface Expense {
  id: string;
  groupId: string;
  description: string;
  amount: number;
  payerId: string;
  date: string;
  createdAt: string;
  updatedAt?: string;
  splits: Split[];
  category?: string;
  type: ExpenseType;
}

export interface Group {
  id: string;
  name: string;
  members: string[]; // User IDs
  type: 'trip' | 'home' | 'couple' | 'other';
  coverImage?: string;
  createdBy: string;
  createdAt: string;
}

export interface Debt {
  from: string;
  to: string;
  amount: number;
}

export type Tab = 'friends' | 'groups' | 'activity' | 'account';

export type ViewState = 
  | { type: 'LOGIN' }
  | { type: 'MAIN_APP'; tab: Tab }
  | { type: 'GROUP_DETAILS'; groupId: string }
  | { type: 'GROUP_SETTINGS'; groupId: string }
  | { type: 'ADD_EXPENSE'; groupId?: string }
  | { type: 'ADD_FRIEND' }
  | { type: 'CREATE_GROUP' };
