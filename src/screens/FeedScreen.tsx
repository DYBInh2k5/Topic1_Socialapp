import { Search, Bell, MessageCircle } from 'lucide-react';
import StatusBar from '../components/StatusBar';
import StoriesRow from '../components/StoriesRow';
import PostCard from '../components/PostCard';
import BottomNav from '../components/BottomNav';
import { stories, posts } from '../data';

interface FeedScreenProps {
  onUserClick: (userId: string) => void;
  activeTab: 'home' | 'explore' | 'post' | 'profile';
  onTabChange: (tab: 'home' | 'explore' | 'post' | 'profile') => void;
}

export default function FeedScreen({ onUserClick, activeTab, onTabChange }: FeedScreenProps) {
  return (
    <div className="flex flex-col h-full bg-surface-primary">
      <StatusBar />

      {/* App Header */}
      <div className="flex items-center justify-between px-5 h-14 bg-surface-primary flex-shrink-0">
        <span className="text-2xl font-bold text-accent">Vibe</span>
        <div className="flex items-center gap-4">
          <button className="text-fg-primary hover:text-accent transition-colors">
            <Search size={24} />
          </button>
          <button className="text-fg-primary hover:text-accent transition-colors">
            <Bell size={24} />
          </button>
          <button className="text-fg-primary hover:text-accent transition-colors">
            <MessageCircle size={24} />
          </button>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        {/* Stories */}
        <StoriesRow stories={stories} onUserClick={onUserClick} />

        {/* Divider */}
        <div className="h-px bg-fg-muted mx-4 mb-3" />

        {/* Posts */}
        <div className="flex flex-col gap-4 pb-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} onUserClick={onUserClick} />
          ))}
        </div>
      </div>

      <BottomNav activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  );
}
