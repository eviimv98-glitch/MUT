import * as Crypto from 'expo-crypto';
import type { File } from 'expo-file-system';

import type { AssistantMode, AssistantReply, ChatMessage } from '@/features/assistant/types/assistant';
import { assistantContext } from '@/features/assistant/utils/context';
import { apiPostForm } from '@/lib/api';
import { getLang } from '@/lib/i18n/lang-store';

interface AskInput {
  mode?: AssistantMode;
  history?: Pick<ChatMessage, 'role' | 'text' | 'error'>[];
  extra?: string;
  focus?: string | null;
  photo?: File;
}

/** One request to MUT, always with what the phone knows about the person. */
export async function askAssistant({ mode = 'chat', history = [], extra = '', focus, photo }: AskInput): Promise<AssistantReply> {
  const key = Crypto.randomUUID().replace(/-/g, '');
  const turns = history.filter((m) => !m.error).map((m) => ({ role: m.role, text: m.text }));
  const context = assistantContext(focus);
  return apiPostForm<AssistantReply>('/assistant/reply', () => {
    const form = new FormData();
    form.append('key', key);
    form.append('lang', getLang());
    form.append('mode', mode);
    form.append('context', context);
    form.append('extra', extra);
    form.append('history', JSON.stringify(turns));
    if (photo) form.append('photo', photo);
    return form;
  });
}
