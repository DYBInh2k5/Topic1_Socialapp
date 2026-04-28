export interface User {
  id: string;
  username: string;
  displayName: string;
  initials: string;
  avatarColor: string;
  bio: string;
  location: string;
  postsCount: number;
  followersCount: string;
  followingCount: number;
  coverColor: string;
}

export interface Post {
  id: string;
  user: User;
  postTitle: string;
  caption: string;
  imageColor: string;
  imageIconColor: string;
  likesCount: number;
  commentsCount: number;
  liked: boolean;
  timestamp: string;
}

export interface Story {
  id: string;
  user: User;
  isOwn?: boolean;
}
