export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  website?: string;
  followersCount: number;
  followingCount: number;
  postsCount: number;
  isFollowing?: boolean;
  isVerified?: boolean;
}

export interface Comment {
  id: string;
  postId: string;
  name: string;
  username: string;
  userAvatar: string;
  text: string;
  createdAt: string;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  isVerified?: boolean;
  image: string;
  caption: string;
  likes: number;
  comments: Comment[];
  saves: number;
  createdAt: string;
  hasLiked?: boolean;
  hasSaved?: boolean;
  category?: "educational" | "movie" | "regular";
}

export interface Story {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  isVerified?: boolean;
  mediaType: "image" | "video";
  url: string;
  createdAt: string;
  isSeen?: boolean;
}

export interface Message {
  id: string;
  chatId: string;
  sender: "me" | "them";
  text: string;
  createdAt: string;
  status?: "sending" | "sent" | "seen";
  reaction?: string;
}

export interface Chat {
  id: string;
  user: User;
  messages: Message[];
  unread?: boolean;
  isOnline?: boolean;
}

export type NotificationType = "like" | "comment" | "follow" | "screenshot" | "search" | "security_alert";

export interface NotificationItem {
  id: string;
  type: NotificationType;
  user: {
    name: string;
    username: string;
    avatar: string;
  };
  postImage?: string;
  commentText?: string;
  createdAt: string;
  isRead?: boolean;
}
