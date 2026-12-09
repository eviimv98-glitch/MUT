export type UsageKind = 'questions' | 'letters';

export interface UsageState {
  /** Lifetime counts, for the free tries. */
  total: Record<UsageKind, number>;
  /** Today's counts, for Premium fair use. */
  day: string;
  today: Record<UsageKind, number>;
  count: (kind: UsageKind) => void;
}
