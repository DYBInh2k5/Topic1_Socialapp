import { useState } from 'react';
import FeedScreen from './screens/FeedScreen';
import ProfileScreen from './screens/ProfileScreen';
import { users } from './data';
import { User } from './types';

type Tab = 'home' | 'explore' | 'post' | 'profile';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const handleUserClick = (userId: string) => {
    const user = users.find((u) => u.id === userId);
    if (user) {
      setSelectedUser(user);
    }
  };

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    if (tab === 'profile') {
      setSelectedUser(users[0]); // own profile
    } else {
      setSelectedUser(null);
    }
  };

  const handleBack = () => {
    setSelectedUser(null);
    setActiveTab('home');
  };

  if (selectedUser) {
    return (
      <div className="w-[390px] h-[844px] overflow-hidden rounded-[40px] shadow-2xl">
        <ProfileScreen
          user={selectedUser}
          onBack={handleBack}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      </div>
    );
  }

  return (
    <div className="w-[390px] h-[844px] overflow-hidden rounded-[40px] shadow-2xl">
      <FeedScreen
        onUserClick={handleUserClick}
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />
    </div>
  );
}
