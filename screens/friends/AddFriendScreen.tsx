import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';

interface AddFriendScreenProps {
  onAdd: (email: string) => void;
  onCancel: () => void;
}

export const AddFriendScreen: React.FC<AddFriendScreenProps> = ({ onAdd, onCancel }) => {
    const [email, setEmail] = useState('');
    return (
        <div className="h-screen bg-white flex flex-col">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3">
                <button onClick={onCancel}><ArrowLeft className="w-6 h-6 text-slate-700" /></button>
                <h2 className="text-lg font-bold text-slate-800">Add Friend</h2>
            </div>
            <div className="p-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Friend's Email</label>
                <div className="flex gap-2">
                    <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="friend@example.com"
                        className="flex-1 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-emerald-500 transition-colors"
                        autoFocus
                    />
                </div>
                <p className="text-xs text-slate-400 mt-3">
                    If they are not on SplitEase yet, we'll create a local account for them.
                </p>
                <button 
                    onClick={() => onAdd(email)}
                    disabled={!email}
                    className="w-full mt-8 bg-emerald-600 text-white font-bold py-3.5 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Add Friend
                </button>
            </div>
        </div>
    );
};
