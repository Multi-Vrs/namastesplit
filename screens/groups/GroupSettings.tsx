import React from 'react';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { Avatar } from '../../components/Avatar';
import { Group, User } from '../../types';

interface GroupSettingsProps {
  group: Group;
  users: Record<string, User>;
  currentUser: User;
  friends: string[];
  onBack: () => void;
  onAddMember: (userId: string) => void;
  onRemoveMember: (userId: string) => void;
}

export const GroupSettings: React.FC<GroupSettingsProps> = ({
  group,
  users,
  currentUser,
  friends,
  onBack,
  onAddMember,
  onRemoveMember
}) => {
  const isAdmin = currentUser.id === group.createdBy;
  const availableFriends = friends.filter(fid => !group.members.includes(fid));

  return (
    <div className="h-screen bg-white flex flex-col">
       {/* Header */}
       <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3">
          <button onClick={onBack}><ArrowLeft className="w-6 h-6 text-slate-700" /></button>
          <h2 className="text-lg font-bold text-slate-800">Group Members</h2>
       </div>

       <div className="p-5 flex-1 overflow-y-auto">
          <h3 className="text-sm font-bold text-slate-400 uppercase mb-3">Members</h3>
          <div className="space-y-4 mb-8">
            {group.members.map(memberId => (
              <div key={memberId} className="flex items-center justify-between">
                 <div className="flex items-center gap-3">
                    <Avatar name={users[memberId]?.name} url={users[memberId]?.avatarUrl} size="md" />
                    <div>
                        <p className="font-bold text-slate-800">{users[memberId]?.name} {memberId === currentUser.id && '(You)'}</p>
                        <p className="text-xs text-slate-400">{users[memberId]?.email}</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-2">
                    {memberId === group.createdBy && (
                        <span className="text-[10px] font-bold bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full uppercase">Admin</span>
                    )}
                    {isAdmin && memberId !== currentUser.id && (
                        <button 
                          onClick={() => onRemoveMember(memberId)}
                          className="p-2 bg-rose-50 text-rose-600 rounded-full hover:bg-rose-100 transition-colors"
                        >
                           <Trash2 className="w-4 h-4" />
                        </button>
                    )}
                 </div>
              </div>
            ))}
          </div>

          {isAdmin && (
            <>
              <h3 className="text-sm font-bold text-slate-400 uppercase mb-3">Add Members</h3>
              {availableFriends.length === 0 ? (
                 <p className="text-slate-400 text-sm">All your friends are already in this group.</p>
              ) : (
                  <div className="space-y-3">
                    {availableFriends.map(friendId => (
                        <div key={friendId} className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-100">
                            <div className="flex items-center gap-3">
                                <Avatar name={users[friendId]?.name} size="sm" />
                                <span className="font-medium text-slate-700">{users[friendId]?.name}</span>
                            </div>
                            <button 
                                onClick={() => onAddMember(friendId)}
                                className="text-sm font-bold text-emerald-600 bg-white px-3 py-1.5 rounded-lg border border-emerald-100 shadow-sm hover:bg-emerald-50"
                            >
                                Add
                            </button>
                        </div>
                    ))}
                  </div>
              )}
            </>
          )}
       </div>
    </div>
  )
}
