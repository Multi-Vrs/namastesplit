import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Group } from '../../types';

interface CreateGroupScreenProps {
  onSave: (name: string, type: Group['type']) => void;
  onCancel: () => void;
}

export const CreateGroupScreen: React.FC<CreateGroupScreenProps> = ({ onSave, onCancel }) => {
    const [name, setName] = useState('');
    const [type, setType] = useState<Group['type']>('other');

    const types: {id: Group['type'], label: string}[] = [
        {id: 'trip', label: 'Trip'},
        {id: 'home', label: 'Home'},
        {id: 'couple', label: 'Couple'},
        {id: 'other', label: 'Other'},
    ];

    return (
        <div className="h-screen bg-white flex flex-col">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3">
                <button onClick={onCancel}><ArrowLeft className="w-6 h-6 text-slate-700" /></button>
                <h2 className="text-lg font-bold text-slate-800">Create Group</h2>
            </div>
            <div className="p-6">
                <div className="mb-6">
                    <label className="block text-sm font-medium text-slate-700 mb-2">Group Name</label>
                    <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Summer Trip"
                        className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-emerald-500 transition-colors"
                        autoFocus
                    />
                </div>
                
                <div className="mb-8">
                    <label className="block text-sm font-medium text-slate-700 mb-3">Type</label>
                    <div className="flex gap-3 overflow-x-auto">
                        {types.map(t => (
                            <button
                                key={t.id}
                                onClick={() => setType(t.id)}
                                className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                                    type === t.id 
                                    ? 'bg-emerald-600 text-white border-emerald-600' 
                                    : 'bg-white text-slate-600 border-slate-200'
                                }`}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>
                </div>

                <button 
                    onClick={() => onSave(name, type)}
                    disabled={!name}
                    className="w-full bg-emerald-600 text-white font-bold py-3.5 rounded-xl disabled:opacity-50"
                >
                    Create Group
                </button>
            </div>
        </div>
    );
};
