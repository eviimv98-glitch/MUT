import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { Profile } from '@/features/journey/types/journey';
import type { JourneyState } from '@/features/journey/types/journey-state';
import { addDays, todayISO } from '@/features/journey/utils/dates';
import { zustandStorage } from '@/lib/storage';

export const EMPTY_PROFILE: Profile = {
  name: '',
  origin: '',
  country: 'de',
  city: 'Berlin',
  arrival: addDays(todayISO(), 30),
  reason: 'Work',
  motherTongue: 'Spanish',
  birthDate: '',
  address: '',
  place: 'Berlin',
  region: '',
  lat: null,
  lon: null,
  nearest: '',
  eu: '',
  budget: '',
  housing: '',
  work: '',
  langLevel: '',
  sector: '',
  worry: '',
};

const NO_ANSWERS: Partial<Profile> = { eu: '', budget: '', housing: '', work: '', langLevel: '', sector: '', worry: '' };

const initial = {
  onboarded: false,
  profile: EMPTY_PROFILE,
  done: {} as Record<string, string>,
  checkedDocs: {} as Record<string, number[]>,
  essentialsOnly: false,
  contacts: [],
  saved: [],
  celebrated: [],
  pendingCelebration: null,
  reports: 0,
  analytics: false,
};

export const useJourneyStore = create<JourneyState>()(
  persist(
    (set) => ({
      ...initial,
      completeOnboarding: (profile) => set({ onboarded: true, profile }),
      updateProfile: (patch) => set((s) => ({ profile: { ...s.profile, ...patch } })),
      toggleDone: (taskID, phase, phaseTaskIDs) =>
        set((s) => {
          if (s.done[taskID]) {
            const { [taskID]: _removed, ...rest } = s.done;
            return { done: rest };
          }
          const done = { ...s.done, [taskID]: todayISO() };
          const phaseComplete = phaseTaskIDs.every((id) => done[id]);
          if (!phaseComplete || s.celebrated.includes(phase)) return { done };
          return { done, celebrated: [...s.celebrated, phase], pendingCelebration: phase };
        }),
      toggleDoc: (taskID, index) =>
        set((s) => {
          const current = s.checkedDocs[taskID] ?? [];
          const next = current.includes(index) ? current.filter((i) => i !== index) : [...current, index];
          return { checkedDocs: { ...s.checkedDocs, [taskID]: next } };
        }),
      setEssentialsOnly: (essentialsOnly) => set({ essentialsOnly }),
      addContact: (name, phone) =>
        set((s) => ({ contacts: [...s.contacts, { id: `${Date.now()}`, name, phone }] })),
      removeContact: (id) => set((s) => ({ contacts: s.contacts.filter((c) => c.id !== id) })),
      toggleSaved: (resourceID) =>
        set((s) => ({
          saved: s.saved.includes(resourceID) ? s.saved.filter((r) => r !== resourceID) : [...s.saved, resourceID],
        })),
      dismissCelebration: () => set({ pendingCelebration: null }),
      reportIssue: () => set((s) => ({ reports: s.reports + 1 })),
      setAnalytics: (analytics) => set({ analytics }),
      clearAnswers: () => set((s) => ({ profile: { ...s.profile, ...NO_ANSWERS } })),
      resetAll: () => set({ ...initial, profile: { ...EMPTY_PROFILE, arrival: addDays(todayISO(), 30) } }),
    }),
    {
      name: 'journey',
      storage: createJSONStorage(() => zustandStorage),
      version: 2,
      // v0 had Portugal and no exact place or answers; v1 had six phases with other ids.
      migrate: (old, version) => {
        const state = old as Partial<JourneyState> & { profile?: Partial<Profile> & { country?: string } };
        const profile = { ...EMPTY_PROFILE, place: state.profile?.city ?? EMPTY_PROFILE.place, ...state.profile } as Profile;
        if ((profile.country as string) === 'pt') Object.assign(profile, { country: 'eu', nearest: '' });
        const phases = version < 2 ? { celebrated: [], pendingCelebration: null } : {};
        return { ...initial, ...state, profile, ...phases } as JourneyState;
      },
    },
  ),
);
