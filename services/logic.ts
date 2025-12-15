import { Expense, User, Debt, Split } from '../types';

/**
 * Calculates the net balance for each user in a group based on expenses.
 * 
 * Logic based on Advanced Expense Calculation:
 * 1. Iterates through every expense.
 * 2. For each split in an expense, creates a conceptual debt transaction:
 *    "Split User (Debtor) owes Payer (Creditor) the split amount".
 * 3. Aggregates these to find the net balance.
 * 
 * Positive Balance = User is Owed.
 * Negative Balance = User Owes.
 */
export const calculateBalances = (expenses: Expense[], members: string[]): Record<string, number> => {
  const balances: Record<string, number> = {};
  
  // Initialize balances for all group members
  members.forEach(m => balances[m] = 0);

  expenses.forEach(expense => {
    const payerId = expense.payerId;

    expense.splits.forEach(split => {
      const debtorId = split.userId;
      const amount = split.amount;

      // Skip invalid members if any data corruption
      if (balances[debtorId] === undefined) balances[debtorId] = 0;
      if (balances[payerId] === undefined) balances[payerId] = 0;

      // Conceptual Transaction: Debtor owes Payer
      // Debtor's balance decreases (Debt increases)
      balances[debtorId] -= amount;

      // Payer's balance increases (Credit increases)
      balances[payerId] += amount;
    });
  });

  return balances;
};

/**
 * Simplified debt calculation (Who owes whom).
 * This uses a greedy algorithm to settle debts, minimizing the number of transactions.
 * This corresponds to the "Group Balance (Simplified)" view.
 */
export const calculateDebts = (balances: Record<string, number>): Debt[] => {
  const debts: Debt[] = [];
  const debtors: { id: string; amount: number }[] = [];
  const creditors: { id: string; amount: number }[] = [];

  Object.entries(balances).forEach(([id, amount]) => {
    // Round to 2 decimals to avoid floating point errors
    const rounded = Math.round(amount * 100) / 100;
    if (rounded < -0.01) debtors.push({ id, amount: rounded });
    if (rounded > 0.01) creditors.push({ id, amount: rounded });
  });

  debtors.sort((a, b) => a.amount - b.amount); // Ascending (most negative first)
  creditors.sort((a, b) => b.amount - a.amount); // Descending (most positive first)

  let i = 0; // debtor index
  let j = 0; // creditor index

  while (i < debtors.length && j < creditors.length) {
    const debtor = debtors[i];
    const creditor = creditors[j];

    // The amount to settle is the minimum of what the debtor owes and what the creditor is owed
    const amount = Math.min(Math.abs(debtor.amount), creditor.amount);

    if (amount > 0) {
      debts.push({
        from: debtor.id,
        to: creditor.id,
        amount: Math.round(amount * 100) / 100
      });
    }

    debtor.amount += amount;
    creditor.amount -= amount;

    // If fully settled (within penny precision), move to next
    if (Math.abs(debtor.amount) < 0.01) i++;
    if (creditor.amount < 0.01) j++;
  }

  return debts;
};

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  }).format(amount);
};