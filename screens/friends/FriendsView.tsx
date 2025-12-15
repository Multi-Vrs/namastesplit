import React, { useMemo } from 'react';
import { Plus } from 'lucide-react';
import { Avatar } from '../../components/Avatar';
import { User, Expense } from '../../types';

interface FriendsViewProps {
  friends: string[];
  users: Record<string, User>;
  expenses: Expense[];
  currentUserId: string;
  onAddFriend: () => void;
}

export const FriendsView: React.FC<FriendsViewProps> = ({ 
  friends, 
  users, 
  expenses, 
  currentUserId,
  onAddFriend 
}) => {
  
  // Calculate balance with each friend individually across all groups
  const friendBalances = useMemo(() => {
    const bals: Record<string, number> = {};
    friends.forEach(fid => {
        // Simplified placeholder logic for friend balances
        bals[fid] = 0; 
    });
    return bals;
  }, [friends, expenses, currentUserId]);

  return (
    <div className="pb-24 pt-14 px-5">
       <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800">Friends</h2>
          <button onClick={onAddFriend} className="flex items-center gap-1 text-emerald-600 font-bold text-sm">
            <Plus className="w-4 h-4" /> Add new
          </button>
       </div>

       <div className="space-y-4">
          {friends.length === 0 ? (
            <div className="text-center text-slate-400 py-10">
              <p>You haven't added any friends yet.</p>
            </div>
          ) : (
            friends.map(fid => (
              <div key={fid} className="bg-white p-4 rounded-xl shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar name={users[fid]?.name} size="md" />
                  <div>
                    <h3 className="font-bold text-slate-800">{users[fid]?.name}</h3>
                    <p className="text-xs text-slate-400">{users[fid]?.email}</p>
                  </div>
                </div>
                {/* Placeholder for balance */}
                <span className="text-xs font-bold text-slate-300">
                    Settled
                </span>
              </div>
            ))
          )}
       </div>
    </div>
  );
};
