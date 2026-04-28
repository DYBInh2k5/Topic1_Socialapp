import { Story } from '../types';
import Avatar from './Avatar';

interface StoriesRowProps {
  stories: Story[];
  onUserClick: (userId: string) => void;
}

export default function StoriesRow({ stories, onUserClick }: StoriesRowProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-2 overflow-x-auto flex-shrink-0">
      {stories.map((story) => (
        <div
          key={story.id}
          className="flex flex-col items-center gap-1 flex-shrink-0 cursor-pointer"
          onClick={() => onUserClick(story.user.id)}
        >
          <Avatar
            initials={story.user.initials}
            color={story.user.avatarColor}
            size="sm"
            withRing
          />
          <span className="text-[10px] text-fg-secondary">
            {story.isOwn ? 'You' : story.user.displayName.split(' ')[0]}
          </span>
        </div>
      ))}
    </div>
  );
}
