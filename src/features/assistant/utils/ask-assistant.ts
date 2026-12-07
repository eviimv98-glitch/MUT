import * as Crypto from 'expo-crypto';
import type { File } from 'expo-file-system';

import type { AssistantReply, ChatMessage } from '@/features/assistant/types/assistant';
import { apiPostForm } from '@/lib/api';

interface AskInput {
  lang: string;
  country: string;
  city: string;
  step: string;
  history: ChatMessage[];
  photo?: File;
}

export async function askAssistant({ lang, country, city, step, history, photo }: AskInput): Promise<AssistantReply> {
  const key = Crypto.randomUUID().replace(/-/g, '');
  const turns = history.filter((m) => !m.error).map((m) => ({ role: m.role, text: m.text }));
  return apiPostForm<AssistantReply>('/assistant/reply', () => {
    const form = new FormData();
    form.append('key', key);
    form.append('lang', lang);
    form.append('country', country);
    form.append('city', city);
    form.append('step', step);
    form.append('history', JSON.stringify(turns));
    if (photo) form.append('photo', photo);
    return form;
  });
}
