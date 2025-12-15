import React, { useMemo } from 'react';
import { Settings, Mail, LogOut } from 'lucide-react';
import { Avatar } from '../../components/Avatar';
import { calculateBalances, formatCurrency } from '../../services/logic';
import { User, Group, Expense } from '../../types';

interface AccountViewProps {
  user: User;
  groups: Group[];
  expenses: Expense[];
  onLogout: () => void;
}

export const AccountView: React.FC<AccountViewProps> = ({ user, groups, expenses, onLogout }) => {
  const netBalance = useMemo(() => {
    let total = 0;
    groups.forEach(group => {
      const groupExpenses = expenses.filter(e => e.groupId === group.id);
      const balances = calculateBalances(groupExpenses, group.members);
      total += balances[user.id] || 0;
    });
    return total;
  }, [groups, expenses, user.id]);

  return (
    <div className="pb-24 pt-14 px-5">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Account</h2>
      
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-6 flex flex-col items-center">
        <Avatar name={user.name} url={user.avatarUrl} size="xl" className="mb-4" />
        <h3 className="text-xl font-bold text-slate-800">{user.name}</h3>
        <p className="text-slate-500 text-sm mb-6">{user.email}</p>
        
        <div className="w-full bg-slate-50 rounded-xl p-4 text-center">
             <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Net Balance</p>
             <h1 className={`text-3xl font-extrabold ${netBalance >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                {netBalance >= 0 ? '+' : ''}{formatCurrency(netBalance)}
             </h1>
        </div>
      </div>

      <div className="space-y-2">
        <button className="w-full bg-white p-4 rounded-xl shadow-sm flex items-center gap-3 text-slate-700 hover:bg-slate-50">
            <Settings className="w-5 h-5 text-slate-400" />
            <span className="font-medium">Preferences</span>
        </button>
        <button className="w-full bg-white p-4 rounded-xl shadow-sm flex items-center gap-3 text-slate-700 hover:bg-slate-50">
            <Mail className="w-5 h-5 text-slate-400" />
            <span className="font-medium">Contact Support</span>
        </button>
        <button onClick={onLogout} className="w-full bg-white p-4 rounded-xl shadow-sm flex items-center gap-3 text-rose-600 hover:bg-rose-50 mt-4">
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Log Out</span>
        </button>
      </div>
    </div>
  );
};
