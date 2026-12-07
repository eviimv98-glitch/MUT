export type AvatarKey = 'lena' | 'david' | 'mai' | 'you' | 'amara' | 'tomas' | 'sofia';

export interface Author {
  name: string;
  avatar: AvatarKey;
  role: 'Traveler' | 'Volunteer';
  verified?: boolean;
}

export interface Post {
  id: string;
  author: Author;
  createdAt: number;
  title: string;
  body: string;
  likes: number;
}

export interface Comment {
  id: string;
  author: Author;
  createdAt: number;
  body: string;
}

export interface Person {
  id: string;
  author: Author;
  shared: number;
  bio: string;
  languages: string[];
}

export interface CommunityState {
  posts: Post[];
  comments: Record<string, Comment[]>;
  liked: string[];
  hidden: string[];
  connected: string[];
  rulesAccepted: boolean;
  addPost: (title: string, body: string, name: string) => string;
  addComment: (postID: string, body: string, name: string) => void;
  toggleLike: (postID: string) => void;
  hidePost: (postID: string) => void;
  toggleConnect: (personID: string) => void;
  acceptRules: () => void;
  resetCommunity: () => void;
}
