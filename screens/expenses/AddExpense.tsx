import React, { useState, useEffect } from 'react';
import { Receipt, CreditCard, CheckCircle2 } from 'lucide-react';
import { Avatar } from '../../components/Avatar';
import { formatCurrency } from '../../services/logic';
import { Group, User, Expense, Split } from '../../types';

interface AddExpenseProps {
  groups: Group[];
  users: Record<string, User>;
  onSave: (expense: Partial<Expense>) => void;
  onCancel: () => void;
  currentUser: User;
  preselectedGroupId?: string;
}

export const AddExpense: React.FC<AddExpenseProps> = ({ 
  groups, 
  users, 
  onSave, 
  onCancel,
  currentUser,
  preselectedGroupId
}) => {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [groupId, setGroupId] = useState(preselectedGroupId || groups[0]?.id || '');
  const [splitType, setSplitType] = useState<'equal' | 'unequal'>('equal');
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [manualAmounts, setManualAmounts] = useState<Record<string, string>>({});

  const activeGroup = groups.find(g => g.id === groupId);

  useEffect(() => {
    if (activeGroup) {
      setSelectedMembers(activeGroup.members);
    }
  }, [activeGroup, groupId]);

  const handleSubmit = () => {
    if (!amount || !description || !groupId) return;
    
    const totalAmount = parseFloat(amount);
    let finalSplits: Split[] = [];

    if (splitType === 'equal') {
        const count = selectedMembers.length;
        if (count > 0) {
            const splitAmount = Math.floor((totalAmount / count) * 100) / 100;
            const remainder = totalAmount - (splitAmount * count);
            
            finalSplits = selectedMembers.map((uid, index) => {
                let memberAmount = splitAmount;
                // Distribute pennies to first few members to ensure exact sum
                if (index < Math.round(remainder * 100)) {
                    memberAmount += 0.01;
                }
                return { userId: uid, amount: parseFloat(memberAmount.toFixed(2)) };
            });
        }
    } else {
        finalSplits = selectedMembers.map(uid => ({ 
            userId: uid, 
            amount: parseFloat(manualAmounts[uid] || '0') 
        }));
    }

    onSave({
        groupId,
        description,
        amount: totalAmount,
        payerId: currentUser.id,
        date: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        splits: finalSplits,
        type: 'EXPENSE'
    });
  };

  return (
    <div className="h-screen bg-white flex flex-col">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <button onClick={onCancel} className="text-slate-500 font-medium">Cancel</button>
        <h2 className="text-lg font-bold text-slate-800">Add Expense</h2>
        <button 
            onClick={handleSubmit} 
            disabled={!amount || !description}
            className="text-emerald-600 font-bold disabled:opacity-50"
        >
            Save
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-5">
        <div className="mb-8">
            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Group</label>
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                {groups.map(g => (
                    <button
                        key={g.id}
                        onClick={() => setGroupId(g.id)}
                        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors border ${groupId === g.id ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-slate-200'}`}
                    >
                        {g.name}
                    </button>
                ))}
            </div>
        </div>

        <div className="flex items-center gap-2 mb-8">
            <span className="text-3xl font-bold text-slate-400">₹</span>
            <input 
                type="number" 
                placeholder="0" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="text-5xl font-bold text-slate-800 w-full outline-none placeholder:text-slate-200"
                autoFocus
            />
        </div>

        <div className="mb-8 space-y-4">
            <div className="bg-slate-50 rounded-xl p-3 flex items-center gap-3">
                <Receipt className="w-5 h-5 text-slate-400" />
                <input 
                    type="text" 
                    placeholder="What is this for?" 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="bg-transparent w-full outline-none font-medium text-slate-800"
                />
            </div>
            
            <div className="bg-slate-50 rounded-xl p-3 flex items-center gap-3 cursor-pointer">
                <CreditCard className="w-5 h-5 text-slate-400" />
                <div className="flex-1">
                    <p className="text-xs text-slate-500">Paid by</p>
                    <p className="font-bold text-slate-800">You</p>
                </div>
            </div>
        </div>

        <div className="mb-4">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-slate-800">Split</h3>
                <div className="flex bg-slate-100 rounded-lg p-0.5">
                    <button 
                        onClick={() => setSplitType('equal')}
                        className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${splitType === 'equal' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500'}`}
                    >
                        Equally
                    </button>
                    <button 
                        onClick={() => setSplitType('unequal')}
                        className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${splitType === 'unequal' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500'}`}
                    >
                        Unequally
                    </button>
                </div>
            </div>

            <div className="space-y-2">
                {activeGroup?.members.map(uid => (
                    <div key={uid} className="flex items-center justify-between p-2">
                        <div className="flex items-center gap-3">
                             <button 
                                onClick={() => {
                                    if (selectedMembers.includes(uid)) {
                                        setSelectedMembers(selectedMembers.filter(id => id !== uid));
                                    } else {
                                        setSelectedMembers([...selectedMembers, uid]);
                                    }
                                }}
                                className={`w-5 h-5 rounded-full border flex items-center justify-center ${selectedMembers.includes(uid) ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300'}`}
                             >
                                 {selectedMembers.includes(uid) && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                             </button>
                             <Avatar name={users[uid].name} size="sm" />
                             <span className="font-medium text-slate-700">{users[uid].name}</span>
                        </div>
                        
                        {splitType === 'equal' ? (
                            <span className="text-sm font-medium text-slate-500">
                                {selectedMembers.includes(uid) && amount && selectedMembers.length > 0
                                    ? formatCurrency(parseFloat(amount) / selectedMembers.length) 
                                    : '₹0'}
                            </span>
                        ) : (
                             selectedMembers.includes(uid) && (
                                <div className="flex items-center gap-1 border-b border-slate-300 w-20">
                                    <span className="text-slate-400">₹</span>
                                    <input 
                                        type="number" 
                                        className="w-full outline-none text-right font-medium text-slate-800"
                                        placeholder="0"
                                        value={manualAmounts[uid] || ''}
                                        onChange={(e) => setManualAmounts({...manualAmounts, [uid]: e.target.value})}
                                    />
                                </div>
                             )
                        )}
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};
