import { useState } from 'react';
import { ArrowLeft, Settings, ImageIcon } from 'lucide-react';
import StatusBar from '../components/StatusBar';
import BottomNav from '../components/BottomNav';
import Avatar from '../components/Avatar';
import { User } from '../types';
import { posts } from '../data';

type ProfileTab = 'posts' | 'saved' | 'tagged';

interface ProfileScreenProps {
  user: User;
  onBack: () => void;
  activeTab: 'home' | 'explore' | 'post' | 'profile';
  onTabChange: (tab: 'home' | 'explore' | 'post' | 'profile') => void;
}

const gridColors = [
  { bg: '#DDD6FE', icon: '#8B5CF6' },
  { bg: '#FEE2E2', icon: '#EF4444' },
  { bg: '#D1FAE5', icon: '#10B981' },
  { bg: '#FEF3C7', icon: '#F59E0B' },
  { bg: '#E0E7FF', icon: '#6366F1' },
  { bg: '#FCE7F3', icon: '#EC4899' },
];

export default function ProfileScreen({ user, onBack, activeTab, onTabChange }: ProfileScreenProps) {
  const [profileTab, setProfileTab] = useState<ProfileTab>('posts');

  const userPosts = posts.filter((p) => p.user.id === user.id);
  const gridItems = userPosts.length > 0
    ? userPosts.map((p, i) => ({ bg: p.imageColor, icon: p.imageIconColor, id: p.id + i }))
    : gridColors.map((c, i) => ({ ...c, id: String(i) }));

  return (
    <div className="flex flex-col h-full bg-surface-primary">
      <StatusBar />

      {/* Profile Header */}
      <div className="flex items-center justify-between px-5 h-14 bg-surface-primary flex-shrink-0">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-fg-primary hover:text-accent transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <span className="text-lg font-bold text-fg-primary">Profile</span>
        <button className="text-fg-primary hover:text-accent transition-colors">
          <Settings size={24} />
        </button>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        {/* Cover Photo */}
        <div
          className="w-full h-[140px] flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: user.coverColor }}
        >
          <ImageIcon size={32} style={{ color: user.avatarColor }} />
        </div>

        {/* Profile Info */}
        <div className="bg-surface-primary px-5 pb-4 flex flex-col gap-3">
          {/* Avatar row */}
          <div className="flex items-center justify-between pt-12">
            {/* Avatar — overlaps cover */}
            <div className="relative -mt-[72px]">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center border-[3px] border-surface-primary"
                style={{ backgroundColor: user.avatarColor }}
              >
                <span className="text-2xl font-bold text-white">{user.initials}</span>
              </div>
            </div>

            {/* Edit Profile button */}
            <button className="flex items-center gap-1.5 px-4 py-2 rounded-full border-[1.5px] border-accent text-accent text-[13px] font-semibold hover:bg-accent hover:text-white transition-all">
              Edit Profile
            </button>
          </div>

          {/* Name & Bio */}
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-bold text-fg-primary">{user.displayName}</h2>
            <p className="text-sm text-fg-secondary">{user.username}</p>
            <p className="text-sm text-fg-primary leading-relaxed mt-1">
              {user.bio}<br />{user.location}
            </p>
          </div>

          {/* Stats */}
          <div className="flex w-full">
            {[
              { value: user.postsCount, label: 'Bài đăng' },
              { value: user.followersCount, label: 'Người theo dõi' },
              { value: user.followingCount, label: 'Đang theo dõi' },
            ].map(({ value, label }) => (
              <div key={label} className="flex-1 flex flex-col items-center gap-0.5">
                <span className="text-lg font-bold text-fg-primary">{value}</span>
                <span className="text-xs text-fg-secondary text-center">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex bg-surface-primary px-5 border-b border-fg-muted flex-shrink-0">
          {(['posts', 'saved', 'tagged'] as ProfileTab[]).map((tab) => {
            const labels: Record<ProfileTab, string> = {
              posts: 'Bài đăng',
              saved: 'Đã lưu',
              tagged: 'Được gắn thẻ',
            };
            const isActive = profileTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setProfileTab(tab)}
                className={`flex-1 flex flex-col items-center justify-center h-11 gap-0 transition-colors ${
                  isActive ? 'text-accent' : 'text-fg-secondary'
                }`}
              >
                <span className={`text-sm ${isActive ? 'font-bold' : 'font-normal'}`}>
                  {labels[tab]}
                </span>
                <div
                  className={`w-full h-0.5 mt-1 transition-colors ${
                    isActive ? 'bg-accent' : 'bg-transparent'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Photo Grid */}
        <div className="p-0.5 flex flex-col gap-0.5">
          {[0, 1].map((rowIdx) => (
            <div key={rowIdx} className="flex gap-0.5">
              {gridItems.slice(rowIdx * 3, rowIdx * 3 + 3).map((cell) => (
                <div
                  key={cell.id}
                  className="flex-1 h-[120px] rounded-[4px] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: cell.bg }}
                >
                  <ImageIcon size={24} style={{ color: cell.icon }} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <BottomNav activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  );
}
