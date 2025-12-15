import React from 'react';
import { Plus, Users, Home, Receipt } from 'lucide-react';
import { calculateBalances, formatCurrency } from '../../services/logic';
import { Group, Expense, User } from '../../types';

interface GroupsViewProps {
  groups: Group[];
  expenses: Expense[];
  user: User;
  onGroupClick: (id: string) => void;
  onCreateGroup: () => void;
}

export const GroupsView: React.FC<GroupsViewProps> = ({ 
  groups, 
  expenses, 
  user,
  onGroupClick,
  onCreateGroup 
}) => {
  return (
    <div className="pb-24 pt-14 px-5">
      <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800">Groups</h2>
          <button onClick={onCreateGroup} className="flex items-center gap-1 text-emerald-600 font-bold text-sm">
            <Plus className="w-4 h-4" /> Create new
          </button>
       </div>

      <div className="space-y-3">
        {groups.map(group => {
            const groupExpenses = expenses.filter(e => e.groupId === group.id);
            const balances = calculateBalances(groupExpenses, group.members);
            const userBalance = balances[user.id] || 0;

          return (
            <div 
              key={group.id} 
              onClick={() => onGroupClick(group.id)}
              className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between active:scale-[0.98] transition-transform cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-500">
                  {group.type === 'trip' && <Users className="w-6 h-6" />}
                  {group.type === 'home' && <Home className="w-6 h-6" />}
                  {group.type === 'other' && <Receipt className="w-6 h-6" />}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{group.name}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">{group.members.length} members</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-bold ${userBalance >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {userBalance >= 0 ? 'gets' : 'owes'}
                </p>
                <p className={`font-bold ${userBalance >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {formatCurrency(Math.abs(userBalance))}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
