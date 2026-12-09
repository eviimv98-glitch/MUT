export interface DeadlineSuggestion {
  date: string;
  title: string;
  action: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  photo?: boolean;
  sos?: boolean;
  error?: boolean;
  deadline?: DeadlineSuggestion;
  /** The deadline was added to Mi camino. */
  added?: boolean;
  /** The reply updated the profile ("Lo apunto para ayudarte mejor"). */
  noted?: boolean;
}

export interface AssistantState {
  messages: ChatMessage[];
  /** A step the person asked about from its task screen. */
  focus: { title: string; text: string } | null;
  add: (message: Omit<ChatMessage, 'id'>) => void;
  markAdded: (id: string) => void;
  setFocus: (focus: AssistantState['focus']) => void;
  dropErrors: () => void;
  clear: () => void;
}

export type AssistantMode = 'chat' | 'tips' | 'cv' | 'checkin';

export interface AssistantReply {
  text: string;
  sos: boolean;
  deadline: DeadlineSuggestion | null;
  profile: Record<string, string> | null;
}
