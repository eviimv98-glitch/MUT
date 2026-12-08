export interface CommunityState {
  /** The person asked to hear when the community opens. */
  notify: boolean;
  setNotify: (notify: boolean) => void;
  resetCommunity: () => void;
}
