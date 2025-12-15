import React from 'react';
import { Users, Home, Activity, User as UserIcon } from 'lucide-react';
import { Tab } from '../types';

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (t: Tab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const tabs: { id: Tab; icon: React.ReactNode; label: string }[] = [
    { id: 'friends', icon: <Users className="w-6 h-6" />, label: 'Friends' },
    { id: 'groups', icon: <Home className="w-6 h-6" />, label: 'Groups' },
    { id: 'activity', icon: <Activity className="w-6 h-6" />, label: 'Activity' },
    { id: 'account', icon: <UserIcon className="w-6 h-6" />, label: 'Account' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 pb-safe pt-2 px-6 shadow-lg z-40">
      <div className="flex justify-between items-center pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center gap-1 min-w-[64px] ${
              activeTab === tab.id ? 'text-emerald-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            {tab.icon}
            <span className="text-[10px] font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
