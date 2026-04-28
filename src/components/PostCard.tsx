import { useState } from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal, ImageIcon } from 'lucide-react';
import { Post } from '../types';
import Avatar from './Avatar';

interface PostCardProps {
  post: Post;
  onUserClick: (userId: string) => void;
}

export default function PostCard({ post, onUserClick }: PostCardProps) {
  const [liked, setLiked] = useState(post.liked);
  const [likesCount, setLikesCount] = useState(post.likesCount);
  const [showShareToast, setShowShareToast] = useState(false);

  const handleLike = () => {
    setLiked((prev) => !prev);
    setLikesCount((prev) => (liked ? prev - 1 : prev + 1));
  };

  const handleShare = () => {
    setShowShareToast(true);
    setTimeout(() => setShowShareToast(false), 2000);
  };

  return (
    <div className="relative bg-surface-secondary rounded-2xl p-4 flex flex-col gap-3 shadow-sm mx-4">
      {/* Header */}
      <div className="flex items-center gap-2.5">
        <Avatar
          initials={post.user.initials}
          color={post.user.avatarColor}
          size="md"
          onClick={() => onUserClick(post.user.id)}
        />
        <div className="flex flex-col gap-0.5 flex-1">
          <button
            className="text-sm font-bold text-fg-primary text-left hover:text-accent transition-colors"
            onClick={() => onUserClick(post.user.id)}
          >
            {post.user.username}
          </button>
          <span className="text-xs text-fg-secondary">{post.postTitle}</span>
        </div>
        <button className="text-fg-secondary hover:text-fg-primary transition-colors p-1">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Caption */}
      <p className="text-sm text-fg-primary leading-relaxed">{post.caption}</p>

      {/* Image placeholder */}
      <div
        className="w-full h-[200px] rounded-xl flex items-center justify-center"
        style={{ backgroundColor: post.imageColor }}
      >
        <ImageIcon size={40} style={{ color: post.imageIconColor }} />
      </div>

      {/* Action bar */}
      <div className="flex items-center">
        {/* Like */}
        <button
          onClick={handleLike}
          className="flex items-center gap-1.5 pr-3 py-1.5 transition-transform active:scale-90"
        >
          <Heart
            size={20}
            className={`transition-colors ${liked ? 'fill-red-500 text-red-500' : 'text-fg-secondary'}`}
          />
          <span className="text-[13px] text-fg-secondary">{likesCount}</span>
        </button>

        {/* Comment */}
        <button className="flex items-center gap-1.5 pr-3 py-1.5 text-fg-secondary hover:text-accent transition-colors">
          <MessageCircle size={20} />
          <span className="text-[13px]">{post.commentsCount}</span>
        </button>

        {/* Share */}
        <button
          onClick={handleShare}
          className="flex items-center gap-1.5 pr-3 py-1.5 text-fg-secondary hover:text-accent transition-colors"
        >
          <Share2 size={20} />
          <span className="text-[13px]">Share</span>
        </button>

        {/* Timestamp */}
        <span className="ml-auto text-[11px] text-fg-muted">{post.timestamp}</span>
      </div>

      {/* Share toast */}
      {showShareToast && (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 bg-surface-inverse text-fg-inverse text-xs px-3 py-1.5 rounded-full whitespace-nowrap">
          Đã sao chép liên kết!
        </div>
      )}
    </div>
  );
}
