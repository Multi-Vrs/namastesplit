import React, { useState, useMemo } from 'react';
import { ArrowLeft, Settings, Banknote, CheckCircle2, ArrowRightLeft, Plus } from 'lucide-react';
import { Avatar } from '../../components/Avatar';
import { calculateBalances, calculateDebts, formatCurrency } from '../../services/logic';
import { Group, Expense, User } from '../../types';

interface GroupDetailProps {
  user: User;
  group: Group;
  expenses: Expense[];
  users: Record<string, User>;
  onBack: () => void;
  onAddExpense: () => void;
  onSettle: (from: string, to: string, amount: number) => void;
  onSettings: () => void;
}

export const GroupDetail: React.FC<GroupDetailProps> = ({ 
  user, 
  group, 
  expenses,
  users,
  onBack, 
  onAddExpense,
  onSettle,
  onSettings
}) => {
  const [activeTab, setActiveTab] = useState<'expenses' | 'balances'>('expenses');
  
  const balances = useMemo(() => calculateBalances(expenses, group.members), [expenses, group]);
  const debts = useMemo(() => calculateDebts(balances), [balances]);

  const totalGroupSpend = expenses
    .filter(e => e.type === 'EXPENSE')
    .reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="h-screen flex flex-col bg-slate-50">
      <div className="bg-white px-5 pt-6 pb-4 shadow-sm z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
             <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-50">
                <ArrowLeft className="w-6 h-6 text-slate-700" />
             </button>
             <h2 className="text-xl font-bold text-slate-800">{group.name}</h2>
          </div>
          <button 
             onClick={onSettings}
             className="p-2 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-600"
          >
             <Settings className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex gap-2 p-1 bg-slate-100 rounded-lg">
          <button 
            onClick={() => setActiveTab('expenses')}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'expenses' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'}`}
          >
            Expenses
          </button>
          <button 
            onClick={() => setActiveTab('balances')}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'balances' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'}`}
          >
            Balances
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-5 pt-4">
        {activeTab === 'expenses' ? (
          <div className="space-y-4">
            <div className="text-center py-4 bg-emerald-50 rounded-xl mb-4 border border-emerald-100">
                <p className="text-xs text-emerald-600 font-semibold uppercase tracking-wider">Total Group Spend</p>
                <p className="text-2xl font-bold text-emerald-800 mt-1">{formatCurrency(totalGroupSpend)}</p>
            </div>

            {expenses.length === 0 ? (
                <div className="text-center py-10 text-slate-400">
                    <p>No expenses yet.</p>
                </div>
            ) : (
                expenses.map(expense => {
                  if (expense.type === 'SETTLEMENT') {
                    return (
                       <div key={expense.id} className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-4 border-l-4 border-emerald-400 opacity-80">
                           <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                              <Banknote className="w-5 h-5 text-emerald-600" />
                           </div>
                           <div className="flex-1">
                              <p className="text-sm text-slate-800">
                                <span className="font-bold">{users[expense.payerId]?.name}</span> paid <span className="font-bold">{users[expense.splits[0].userId]?.name}</span>
                              </p>
                              <p className="text-xs text-slate-400">{new Date(expense.date).toLocaleDateString()}</p>
                           </div>
                           <p className="font-bold text-emerald-600">{formatCurrency(expense.amount)}</p>
                       </div>
                    );
                  }

                  const userLent = expense.payerId === user.id 
                            ? expense.amount - (expense.splits.find(s => s.userId === user.id)?.amount || 0)
                            : 0;
                  const userOwed = expense.payerId !== user.id 
                            ? expense.splits.find(s => s.userId === user.id)?.amount || 0
                            : 0;

                  return (
                    <div key={expense.id} className="bg-white p-4 rounded-xl shadow-sm flex items-center justify-between">
                        <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-xs font-bold text-slate-500">
                            {new Date(expense.date).getDate()}
                        </div>
                        <div>
                            <p className="font-bold text-slate-800">{expense.description}</p>
                            <p className="text-xs text-slate-500">
                            <span className="font-medium text-slate-700">{users[expense.payerId]?.name}</span> paid {formatCurrency(expense.amount)}
                            </p>
                        </div>
                        </div>
                        <div className="text-right">
                        {userLent > 0 && (
                            <>
                                <p className="text-xs text-slate-400 mb-0.5">you lent</p>
                                <p className="font-bold text-emerald-600 text-sm">{formatCurrency(userLent)}</p>
                            </>
                        )}
                        {userOwed > 0 && (
                            <>
                                <p className="text-xs text-slate-400 mb-0.5">you borrowed</p>
                                <p className="font-bold text-rose-600 text-sm">{formatCurrency(userOwed)}</p>
                            </>
                        )}
                        </div>
                    </div>
                  );
                })
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <h3 className="font-bold text-slate-800 mb-2">Simplified Settlement Plan</h3>
            <p className="text-xs text-slate-500 -mt-2 mb-4">The most efficient way to settle all debts in this group.</p>
            {debts.length === 0 ? (
               <div className="flex flex-col items-center justify-center py-12 text-slate-400">
                   <CheckCircle2 className="w-12 h-12 mb-3 text-emerald-400 opacity-50" />
                   <p>All settled up!</p>
               </div>
            ) : (
                debts.map((debt, idx) => (
                <div key={idx} className="bg-white p-4 rounded-xl shadow-sm flex items-center justify-between border-l-4 border-l-slate-300">
                    <div className="flex items-center gap-3">
                        <Avatar name={users[debt.from]?.name} size="sm" />
                        <div className="flex flex-col">
                            <span className="text-sm font-medium text-slate-800">
                                {debt.from === user.id ? 'You' : users[debt.from]?.name}
                            </span>
                            <span className="text-xs text-slate-400">pays</span>
                        </div>
                        <ArrowRightLeft className="w-4 h-4 text-slate-300 mx-1" />
                        <div className="flex flex-col items-end">
                             <div className="flex items-center gap-2 mb-1">
                                <span className="text-sm font-medium text-slate-800">
                                    {debt.to === user.id ? 'You' : users[debt.to]?.name}
                                </span>
                                <Avatar name={users[debt.to]?.name} size="sm" />
                             </div>
                        </div>
                    </div>
                    <div className="text-right ml-2">
                        <p className="font-bold text-slate-800">{formatCurrency(debt.amount)}</p>
                        <button 
                            onClick={() => onSettle(debt.from, debt.to, debt.amount)}
                            className="text-[10px] font-bold text-emerald-600 uppercase tracking-wide mt-1 hover:underline bg-emerald-50 px-2 py-1 rounded-md"
                        >
                            Mark Paid
                        </button>
                    </div>
                </div>
                ))
            )}

            <div className="mt-8">
                <h3 className="font-bold text-slate-800 mb-4">Current Net Balances</h3>
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                    {Object.entries(balances).map(([uid, amount]) => (
                        <div key={uid} className="flex items-center justify-between p-4 border-b border-slate-50 last:border-0">
                            <div className="flex items-center gap-3">
                                <Avatar name={users[uid]?.name} url={users[uid]?.avatarUrl} size="sm" />
                                <span className="font-medium text-slate-700">{users[uid]?.name}</span>
                            </div>
                            <span className={`font-bold ${(amount as number) >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                                {(amount as number) >= 0 ? '+' : ''}{formatCurrency(amount as number)}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
          </div>
        )}
      </div>

       <button 
        onClick={onAddExpense}
        className="fixed bottom-6 right-6 w-14 h-14 bg-emerald-600 text-white rounded-full shadow-lg shadow-emerald-200 flex items-center justify-center hover:bg-emerald-700 active:scale-95 transition-all z-50"
      >
        <Plus className="w-7 h-7" />
      </button>
    </div>
  );
};
