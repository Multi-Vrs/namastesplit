import React, { useState } from 'react';
import { Group, Expense, User, ViewState } from './types';
import { MOCK_USERS, INITIAL_GROUPS, INITIAL_EXPENSES, INITIAL_FRIENDS } from './data/mock';

// Components & Screens
import { BottomNav } from './components/BottomNav';
import { LoginView } from './screens/auth/LoginView';
import { FriendsView } from './screens/friends/FriendsView';
import { AddFriendScreen } from './screens/friends/AddFriendScreen';
import { GroupsView } from './screens/groups/GroupsView';
import { CreateGroupScreen } from './screens/groups/CreateGroupScreen';
import { GroupDetail } from './screens/groups/GroupDetail';
import { GroupSettings } from './screens/groups/GroupSettings';
import { AddExpense } from './screens/expenses/AddExpense';
import { ActivityView } from './screens/activity/ActivityView';
import { AccountView } from './screens/account/AccountView';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [viewState, setViewState] = useState<ViewState>({ type: 'LOGIN' });
  
  // App Data State (Simulating MongoDB)
  const [groups, setGroups] = useState<Group[]>(INITIAL_GROUPS);
  const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES);
  const [friends, setFriends] = useState<string[]>(INITIAL_FRIENDS);
  const [users, setUsers] = useState<Record<string, User>>(MOCK_USERS);

  const handleLogin = () => {
    setCurrentUser(MOCK_USERS['u1']);
    setViewState({ type: 'MAIN_APP', tab: 'groups' });
  };

  const handleAddExpense = (newExpenseData: Partial<Expense>) => {
    const newExpense: Expense = {
        ...newExpenseData as Expense,
        id: `e${Date.now()}`,
    };
    setExpenses([newExpense, ...expenses]);
    setViewState({ type: 'MAIN_APP', tab: 'groups' });
  };

  const handleSettle = (fromId: string, toId: string, amount: number) => {
    const settlement: Expense = {
      id: `s${Date.now()}`,
      groupId: viewState.type === 'GROUP_DETAILS' ? viewState.groupId : '',
      description: 'Settlement',
      amount: amount,
      payerId: fromId,
      date: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      splits: [{ userId: toId, amount: amount }],
      type: 'SETTLEMENT',
      category: 'Payment'
    };
    setExpenses([...expenses, settlement]);
  };

  const handleAddFriend = (email: string) => {
      const existingUser = Object.values(users).find(u => u.email === email);
      if (existingUser) {
          if (!friends.includes(existingUser.id)) {
              setFriends([...friends, existingUser.id]);
          }
      } else {
          // Create dummy user
          const newUserId = `u${Date.now()}`;
          const newUser: User = {
              id: newUserId,
              name: email.split('@')[0],
              email: email,
              createdAt: new Date().toISOString()
          };
          setUsers({ ...users, [newUserId]: newUser });
          setFriends([...friends, newUserId]);
      }
      setViewState({ type: 'MAIN_APP', tab: 'friends' });
  };

  const handleCreateGroup = (name: string, type: Group['type']) => {
      const newGroup: Group = {
          id: `g${Date.now()}`,
          name,
          type,
          members: [currentUser!.id], // Start with just creator
          createdBy: currentUser!.id,
          createdAt: new Date().toISOString()
      };
      setGroups([...groups, newGroup]);
      setViewState({ type: 'MAIN_APP', tab: 'groups' });
  };

  const handleAddMemberToGroup = (groupId: string, userId: string) => {
      setGroups(groups.map(g => {
          if (g.id === groupId) {
              return { ...g, members: [...g.members, userId] };
          }
          return g;
      }));
  };

  const handleRemoveMemberFromGroup = (groupId: string, userId: string) => {
      setGroups(groups.map(g => {
          if (g.id === groupId) {
              return { ...g, members: g.members.filter(m => m !== userId) };
          }
          return g;
      }));
  };

  // Render Logic
  if (viewState.type === 'LOGIN') {
      return <LoginView onLogin={handleLogin} />;
  }

  if (!currentUser) return null;

  if (viewState.type === 'ADD_EXPENSE') {
      return (
        <AddExpense 
            groups={groups} 
            users={users}
            currentUser={currentUser}
            onSave={handleAddExpense}
            onCancel={() => setViewState({ type: 'MAIN_APP', tab: 'groups' })}
            preselectedGroupId={viewState.groupId}
        />
      );
  }

  if (viewState.type === 'GROUP_DETAILS') {
      const group = groups.find(g => g.id === viewState.groupId);
      if (!group) return <div>Group not found</div>;
      
      const groupExpenses = expenses
        .filter(e => e.groupId === group.id)
        .sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());

      return (
          <GroupDetail 
            user={currentUser}
            group={group}
            expenses={groupExpenses}
            users={users}
            onBack={() => setViewState({ type: 'MAIN_APP', tab: 'groups' })}
            onAddExpense={() => setViewState({ type: 'ADD_EXPENSE', groupId: group.id })}
            onSettle={handleSettle}
            onSettings={() => setViewState({ type: 'GROUP_SETTINGS', groupId: group.id })}
          />
      );
  }

  if (viewState.type === 'GROUP_SETTINGS') {
     const group = groups.find(g => g.id === viewState.groupId);
     if (!group) return <div>Group not found</div>;

     return (
        <GroupSettings 
           group={group}
           users={users}
           currentUser={currentUser}
           friends={friends}
           onBack={() => setViewState({ type: 'GROUP_DETAILS', groupId: group.id })}
           onAddMember={(uid) => handleAddMemberToGroup(group.id, uid)}
           onRemoveMember={(uid) => handleRemoveMemberFromGroup(group.id, uid)}
        />
     );
  }

  if (viewState.type === 'ADD_FRIEND') {
      return <AddFriendScreen onAdd={handleAddFriend} onCancel={() => setViewState({ type: 'MAIN_APP', tab: 'friends' })} />;
  }

  if (viewState.type === 'CREATE_GROUP') {
      return <CreateGroupScreen onSave={handleCreateGroup} onCancel={() => setViewState({ type: 'MAIN_APP', tab: 'groups' })} />;
  }

  // Main Tabbed View
  return (
    <div className="bg-white min-h-screen">
       {viewState.type === 'MAIN_APP' && (
           <>
             {viewState.tab === 'friends' && (
                 <FriendsView 
                    friends={friends} 
                    users={users} 
                    expenses={expenses}
                    currentUserId={currentUser.id}
                    onAddFriend={() => setViewState({ type: 'ADD_FRIEND' })}
                 />
             )}
             {viewState.tab === 'groups' && (
                 <GroupsView 
                    groups={groups} 
                    expenses={expenses} 
                    user={currentUser}
                    onGroupClick={(id) => setViewState({ type: 'GROUP_DETAILS', groupId: id })}
                    onCreateGroup={() => setViewState({ type: 'CREATE_GROUP' })}
                 />
             )}
             {viewState.tab === 'activity' && (
                 <ActivityView expenses={expenses} users={users} />
             )}
             {viewState.tab === 'account' && (
                 <AccountView 
                    user={currentUser} 
                    groups={groups} 
                    expenses={expenses}
                    onLogout={() => setViewState({ type: 'LOGIN' })} 
                 />
             )}
             <BottomNav 
                activeTab={viewState.tab} 
                onTabChange={(t) => setViewState({ type: 'MAIN_APP', tab: t })} 
             />
           </>
       )}
    </div>
  );
}
