import { Group, Expense, User } from '../types';

export const MOCK_USERS: Record<string, User> = {
  'u1': { id: 'u1', name: 'You', email: 'you@example.com', avatarUrl: 'https://picsum.photos/100/100', createdAt: '2023-01-01T00:00:00Z' },
  'u2': { id: 'u2', name: 'Alice', email: 'alice@example.com', createdAt: '2023-01-01T00:00:00Z' },
  'u3': { id: 'u3', name: 'Bob', email: 'bob@example.com', createdAt: '2023-01-01T00:00:00Z' },
  'u4': { id: 'u4', name: 'Charlie', email: 'charlie@example.com', createdAt: '2023-01-01T00:00:00Z' },
};

export const INITIAL_GROUPS: Group[] = [
  { id: 'g1', name: 'Trip to Goa', members: ['u1', 'u2', 'u3', 'u4'], type: 'trip', createdBy: 'u1', createdAt: '2023-10-01T10:00:00Z' },
  { id: 'g2', name: 'House Rent', members: ['u1', 'u2'], type: 'home', createdBy: 'u2', createdAt: '2023-09-15T09:00:00Z' },
];

export const INITIAL_EXPENSES: Expense[] = [
  {
    id: 'e1',
    groupId: 'g1',
    description: 'Flight Tickets',
    amount: 12000,
    payerId: 'u1',
    date: new Date('2023-10-02T10:00:00Z').toISOString(),
    createdAt: new Date('2023-10-02T10:00:00Z').toISOString(),
    splits: [
      { userId: 'u1', amount: 3000 },
      { userId: 'u2', amount: 3000 },
      { userId: 'u3', amount: 3000 },
      { userId: 'u4', amount: 3000 },
    ],
    category: 'Travel',
    type: 'EXPENSE'
  },
  {
    id: 'e2',
    groupId: 'g1',
    description: 'Dinner at Beach',
    amount: 4500,
    payerId: 'u2',
    date: new Date('2023-10-02T20:00:00Z').toISOString(),
    createdAt: new Date('2023-10-02T20:00:00Z').toISOString(),
    splits: [
      { userId: 'u1', amount: 1125 },
      { userId: 'u2', amount: 1125 },
      { userId: 'u3', amount: 1125 },
      { userId: 'u4', amount: 1125 },
    ],
    category: 'Food',
    type: 'EXPENSE'
  }
];

export const INITIAL_FRIENDS = ['u2', 'u3', 'u4'];
