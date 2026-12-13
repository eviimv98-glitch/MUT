import { File } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import * as Speech from 'expo-speech';
import { ExpoSpeechRecognitionModule, useSpeechRecognitionEvent } from 'expo-speech-recognition';
import { useEffect, useRef, useState } from 'react';
import { Keyboard, Linking, Platform } from 'react-native';
import { Presets } from 'react-native-pulsar';

import { useSubscription } from '@/contexts/SubscriptionContext';
import { useAssistantStore } from '@/features/assistant/store/assistant-store';
import type { ChatMessage } from '@/features/assistant/types/assistant';
import { askAssistant } from '@/features/assistant/utils/ask-assistant';
import { deleteQuietly, prepareLetterPhoto } from '@/features/assistant/utils/letter-photo';
import { profilePatch } from '@/features/assistant/utils/profile-patch';
import { suggestions } from '@/features/assistant/utils/suggestions';
import { VOICE_LOCALE } from '@/features/assistant/utils/voice';
import { addDeadline } from '@/features/deadlines/utils/reminders';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { checkLimit, useUsageStore } from '@/features/premium/store/usage-store';
import type { UsageKind } from '@/features/premium/types/usage';
import { openPaywall } from '@/features/premium/utils/gate';
import { ApiError } from '@/lib/api';
import { useLang } from '@/lib/i18n/lang-store';
import { getT } from '@/lib/i18n/strings';
import { isOnline } from '@/lib/online';
import { track } from '@/lib/track';

function errorText(err: unknown): string {
  const a = getT().assistant;
  if (!(err instanceof ApiError)) return a.errorUnavailable;
  if (err.code === 'limit') return a.errorLimit;
  if (err.code === 'refused') return a.errorRefused;
  if (err.code === 'bad_input') return a.errorBadInput;
  return a.errorUnavailable;
}

export function useAssistantScreen() {
  const lang = useLang();
  const messages = useAssistantStore((s) => s.messages);
  const add = useAssistantStore((s) => s.add);
  const dropErrors = useAssistantStore((s) => s.dropErrors);
  const clear = useAssistantStore((s) => s.clear);
  const markAdded = useAssistantStore((s) => s.markAdded);
  const focus = useAssistantStore((s) => s.focus);
  const setFocus = useAssistantStore((s) => s.setFocus);
  const profile = useJourneyStore((s) => s.profile);
  const done = useJourneyStore((s) => s.done);
  const updateProfile = useJourneyStore((s) => s.updateProfile);
  const { isPro } = useSubscription();
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState<'text' | 'photo' | null>(null);
  const [listening, setListening] = useState(false);
  const [speakingID, setSpeakingID] = useState<string | null>(null);
  const [photoSheet, setPhotoSheet] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const draftBeforeVoice = useRef('');

  useEffect(() => () => void Speech.stop(), []);

  useSpeechRecognitionEvent('result', (e) => {
    const heard = e.results[0]?.transcript ?? '';
    const before = draftBeforeVoice.current;
    setDraft(before ? `${before} ${heard}` : heard);
  });
  useSpeechRecognitionEvent('end', () => setListening(false));
  useSpeechRecognitionEvent('error', () => setListening(false));

  /** Free: 3 questions and 1 letter in total. Premium: a quiet daily fair-use cap. */
  async function allowed(kind: UsageKind): Promise<boolean> {
    setNotice(null);
    if (!(await isOnline())) {
      setNotice(getT().local.offlineAssistant);
      return false;
    }
    const limit = checkLimit(kind, isPro);
    if (limit === 'free') {
      openPaywall(kind === 'letters' ? 'letters' : 'assistant', 'assistant');
      return false;
    }
    if (limit === 'fair') {
      setNotice(getT().local.fairUse);
      return false;
    }
    return true;
  }

  async function send(history: ChatMessage[], photo?: File) {
    setBusy(photo ? 'photo' : 'text');
    try {
      const reply = await askAssistant({ history, photo, focus: focus?.text });
      Presets.System.notificationSuccess();
      useUsageStore.getState().count(photo ? 'letters' : 'questions');
      if (photo) track('letter_explained', { deadline: !!reply.deadline });
      const patch = profilePatch(reply.profile);
      if (patch) updateProfile(patch);
      const text = patch ? `${reply.text}\n\n${getT().local.noted}` : reply.text;
      add({ role: 'assistant', text, sos: reply.sos, deadline: reply.deadline ?? undefined, noted: !!patch });
      if (reply.sos) router.push('/sos');
    } catch (err) {
      add({ role: 'assistant', text: errorText(err), error: true });
    } finally {
      if (photo) deleteQuietly(photo.uri);
      setBusy(null);
    }
  }

  async function sendText(preset?: string) {
    const text = (preset ?? draft).trim();
    if (!text || busy) return;
    Keyboard.dismiss();
    if (!(await allowed('questions'))) return;
    if (listening) ExpoSpeechRecognitionModule.stop();
    dropErrors();
    setDraft('');
    const history = [...useAssistantStore.getState().messages, { id: 'new', role: 'user' as const, text }];
    add({ role: 'user', text });
    void send(history);
  }

  async function toggleMic() {
    setNotice(null);
    if (listening) {
      ExpoSpeechRecognitionModule.stop();
      return;
    }
    if (!ExpoSpeechRecognitionModule.isRecognitionAvailable()) {
      setNotice(getT().assistant.micUnavailable);
      return;
    }
    const perm = await ExpoSpeechRecognitionModule.requestPermissionsAsync();
    if (!perm.granted) {
      setNotice(getT().assistant.micDenied);
      return;
    }
    Speech.stop();
    setSpeakingID(null);
    draftBeforeVoice.current = draft.trim();
    setListening(true);
    ExpoSpeechRecognitionModule.start({ lang: VOICE_LOCALE[lang], interimResults: true, addsPunctuation: true });
  }

  function toggleRead(message: ChatMessage) {
    if (speakingID === message.id) {
      Speech.stop();
      setSpeakingID(null);
      return;
    }
    Speech.stop();
    setSpeakingID(message.id);
    Speech.speak(message.text, {
      language: VOICE_LOCALE[lang],
      rate: 0.95,
      onDone: () => setSpeakingID(null),
      onStopped: () => setSpeakingID((id) => (id === message.id ? null : id)),
      onError: () => setSpeakingID(null),
    });
  }

  async function openPhotoSheet() {
    if (await allowed('letters')) setPhotoSheet(true);
  }

  async function pickPhoto(source: 'camera' | 'library') {
    setPhotoSheet(false);
    setNotice(null);
    if (source === 'camera' && Platform.OS !== 'web') {
      const perm = await ImagePicker.requestCameraPermissionsAsync();
      if (!perm.granted) {
        setNotice(getT().assistant.cameraDenied);
        return;
      }
    }
    const options: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: 0.9 };
    const result =
      source === 'camera' ? await ImagePicker.launchCameraAsync(options) : await ImagePicker.launchImageLibraryAsync(options);
    const asset = result.canceled ? null : result.assets[0];
    if (!asset) return;
    dropErrors();
    const text = getT().assistant.photoPrompt;
    const history = [...useAssistantStore.getState().messages, { id: 'new', role: 'user' as const, text }];
    add({ role: 'user', text, photo: true });
    try {
      const photo = await prepareLetterPhoto(asset.uri, asset.width, asset.height);
      if (source === 'camera') deleteQuietly(asset.uri);
      await send(history, photo);
    } catch (err) {
      add({ role: 'assistant', text: errorText(err), error: true });
    }
  }

  function shareWhatsApp(text: string) {
    const encoded = encodeURIComponent(text);
    Linking.openURL(`whatsapp://send?text=${encoded}`).catch(() => Linking.openURL(`https://wa.me/?text=${encoded}`));
  }

  /** "Añadir a Mi camino": Premium, since deadlines and reminders are. */
  async function addToPlan(message: ChatMessage) {
    if (!message.deadline || message.added) return;
    if (!isPro) {
      openPaywall('deadlines', 'assistant');
      return;
    }
    const { reminders } = await addDeadline(message.deadline);
    markAdded(message.id);
    Presets.System.notificationSuccess();
    setNotice(reminders ? getT().local.deadlineAdded : getT().local.deadlineAddedNoReminders);
  }

  function retry() {
    const history = useAssistantStore.getState().messages.filter((m) => !m.error);
    dropErrors();
    const lastUser = history.at(-1);
    if (lastUser?.photo) {
      setPhotoSheet(true);
      return;
    }
    if (lastUser?.role === 'user') void send(history);
  }

  return {
    name: profile.name,
    messages,
    focus,
    clearFocus: () => setFocus(null),
    suggestions: suggestions(profile, done, focus?.title),
    openPhotoSheet,
    addToPlan,
    draft,
    setDraft,
    busy,
    listening,
    speakingID,
    photoSheet,
    setPhotoSheet,
    notice,
    sendText,
    toggleMic,
    toggleRead,
    pickPhoto,
    shareWhatsApp,
    retry,
    clear,
  };
}
