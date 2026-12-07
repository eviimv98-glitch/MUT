export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  photo?: boolean;
  sos?: boolean;
  error?: boolean;
}

export interface AssistantState {
  messages: ChatMessage[];
  add: (message: Omit<ChatMessage, 'id'>) => void;
  dropErrors: () => void;
  clear: () => void;
}

export interface AssistantReply {
  text: string;
  sos: boolean;
}
