import React from 'react';
import { Banknote, Receipt } from 'lucide-react';
import { formatCurrency } from '../../services/logic';
import { Expense, User } from '../../types';

interface ActivityViewProps {
  expenses: Expense[];
  users: Record<string, User>;
}

export const ActivityView: React.FC<ActivityViewProps> = ({ expenses, users }) => {
  const sortedExpenses = [...expenses].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  return (
    <div className="pb-24 pt-14 px-5">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Activity</h2>
      <div className="space-y-4">
        {sortedExpenses.map(expense => (
            <div key={expense.id} className="bg-white p-4 rounded-xl shadow-sm flex gap-3 items-start border border-slate-50">
                <div className={`mt-1 min-w-[32px] min-h-[32px] rounded-full flex items-center justify-center ${expense.type === 'SETTLEMENT' ? 'bg-emerald-100' : 'bg-slate-100'}`}>
                    {expense.type === 'SETTLEMENT' ? (
                      <Banknote className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Receipt className="w-4 h-4 text-slate-500" />
                    )}
                </div>
                <div className="flex-1">
                    <p className="text-sm text-slate-800">
                        {expense.type === 'SETTLEMENT' ? (
                            <>
                              <span className="font-semibold">{users[expense.payerId]?.name || 'Unknown'}</span> paid 
                              <span className="font-bold"> {users[expense.splits[0].userId]?.name}</span>
                            </>
                        ) : (
                            <>
                              <span className="font-semibold">{users[expense.payerId]?.name || 'Unknown'}</span> added 
                              <span className="font-bold"> {expense.description}</span>
                            </>
                        )}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">{new Date(expense.date).toLocaleDateString()} • {formatCurrency(expense.amount)}</p>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};
