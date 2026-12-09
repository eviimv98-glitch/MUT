import type { PhaseID, Profile, TrustedContact } from '@/features/journey/types/journey';

export interface JourneyState {
  onboarded: boolean;
  profile: Profile;
  done: Record<string, string>;
  checkedDocs: Record<string, number[]>;
  essentialsOnly: boolean;
  contacts: TrustedContact[];
  saved: string[];
  celebrated: PhaseID[];
  pendingCelebration: PhaseID | null;
  reports: number;
  analytics: boolean;
  completeOnboarding: (profile: Profile) => void;
  updateProfile: (patch: Partial<Profile>) => void;
  toggleDone: (taskID: string, phase: PhaseID, phaseTaskIDs: string[]) => void;
  toggleDoc: (taskID: string, index: number) => void;
  setEssentialsOnly: (value: boolean) => void;
  addContact: (name: string, phone: string) => void;
  removeContact: (id: string) => void;
  toggleSaved: (resourceID: string) => void;
  dismissCelebration: () => void;
  reportIssue: () => void;
  setAnalytics: (value: boolean) => void;
  clearAnswers: () => void;
  resetAll: () => void;
}
