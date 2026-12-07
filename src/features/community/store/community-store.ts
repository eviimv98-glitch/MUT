import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { CommunityState } from '@/features/community/types/community';
import { seedComments, seedPosts } from '@/features/community/utils/seed';
import { zustandStorage } from '@/lib/storage';

function me(name: string) {
  return { name: name || 'You', avatar: 'you' as const, role: 'Traveler' as const };
}

export const useCommunityStore = create<CommunityState>()(
  persist(
    (set) => ({
      posts: seedPosts(),
      comments: seedComments(),
      liked: [],
      hidden: [],
      connected: [],
      rulesAccepted: false,
      addPost: (title, body, name) => {
        const id = `u${Date.now()}`;
        set((s) => ({
          posts: [{ id, author: me(name), createdAt: Date.now(), title, body, likes: 0 }, ...s.posts],
          comments: { ...s.comments, [id]: [] },
        }));
        return id;
      },
      addComment: (postID, body, name) =>
        set((s) => ({
          comments: {
            ...s.comments,
            [postID]: [...(s.comments[postID] ?? []), { id: `${Date.now()}`, author: me(name), createdAt: Date.now(), body }],
          },
        })),
      toggleLike: (postID) =>
        set((s) => ({ liked: s.liked.includes(postID) ? s.liked.filter((p) => p !== postID) : [...s.liked, postID] })),
      hidePost: (postID) => set((s) => ({ hidden: [...s.hidden, postID] })),
      toggleConnect: (personID) =>
        set((s) => ({
          connected: s.connected.includes(personID) ? s.connected.filter((p) => p !== personID) : [...s.connected, personID],
        })),
      acceptRules: () => set({ rulesAccepted: true }),
      resetCommunity: () =>
        set({ posts: seedPosts(), comments: seedComments(), liked: [], hidden: [], connected: [], rulesAccepted: false }),
    }),
    {
      name: 'community',
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);
