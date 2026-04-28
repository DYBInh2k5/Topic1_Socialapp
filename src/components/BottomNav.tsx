import { House, Compass, CirclePlus, User } from 'lucide-react';

type Tab = 'home' | 'explore' | 'post' | 'profile';

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const tabs: { id: Tab; icon: React.ElementType; label: string }[] = [
  { id: 'home', icon: House, label: 'HOME' },
  { id: 'explore', icon: Compass, label: 'EXPLORE' },
  { id: 'post', icon: CirclePlus, label: 'POST' },
  { id: 'profile', icon: User, label: 'PROFILE' },
];

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <div className="flex items-center justify-center bg-surface-primary px-[21px] pt-3 pb-[21px] flex-shrink-0">
      <div
        className="flex w-full h-[62px] bg-surface-secondary rounded-[36px] border border-fg-muted p-1"
      >
        {tabs.map(({ id, icon: Icon, label }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              className={`flex flex-col flex-1 items-center justify-center gap-1 rounded-[26px] transition-all duration-200 ${
                isActive ? 'bg-accent' : 'bg-transparent'
              }`}
            >
              <Icon
                size={18}
                className={isActive ? 'text-fg-inverse' : 'text-fg-secondary'}
              />
              <span
                className={`text-[10px] font-semibold tracking-[0.5px] ${
                  isActive ? 'text-fg-inverse' : 'text-fg-secondary'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
