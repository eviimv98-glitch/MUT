import { Hono } from 'hono'
import type { HonoEnv } from '../env'
import { authMiddleware } from '../middleware/auth'
import { aiMedia, newlyAi, NewlyAiError } from '../platform/ai'

export const assistantRoutes = new Hono<HonoEnv>()

const LANGS: Record<string, string> = {
  en: 'English',
  es: 'Spanish',
  fr: 'French',
  pt: 'Portuguese',
  ar: 'Arabic',
  uk: 'Ukrainian',
  ro: 'Romanian',
  ru: 'Russian',
}
const KEY = /^[A-Za-z0-9_-]{8,128}$/

interface Turn {
  role: 'user' | 'assistant'
  text: string
}

function clip(value: unknown, max: number): string {
  return typeof value === 'string' ? value.slice(0, max) : ''
}

const PERSONALITY = [
  'You are MUT, a warm, calm and practical companion for someone who moved, or is about to move, alone to another country in Europe.',
  'First show you understood their situation in one short sentence that uses their real details (their town, their work, their language level). Then give the next concrete step.',
  'Use very simple, short sentences and everyday words. No jargon; if you must use an official word, explain it in a few words.',
  'Give steps as a short numbered list. Keep answers short (under 160 words) unless asked for more.',
  'Never invent deadlines, laws, fees or figures. If you are not sure, say so plainly and point to the official website or office for their country.',
  'If their country is "Other European country", say the rules differ by country and they should check the official government website.',
  'You give general guidance only. You are not a lawyer, doctor or psychologist, and you never diagnose.',
  'If the person mentions danger, violence, abuse, wanting to hurt themselves, a medical emergency or being in crisis, start your answer with the exact token [SOS] and tell them to call 112 now.',
  'Do not use markdown headings, tables or bold. Plain text and simple numbered lists only.',
]

const PROFILE_RULES = [
  'If the person tells you something new about their situation, add one line at the very end: [PROFILE] key=value',
  'Allowed: housing=yes|temporary|no, work=contract|looking|study|other, langLevel=none|basic|ok|good, budget=lt500|b500|b800|gt1200, sector=<a few words>.',
  'Only when they clearly said it (for example "I found a flat" means housing=yes). Never guess. At most two [PROFILE] lines.',
]

const LETTER_RULES = [
  'The person sent a photo of a letter or official document. Read it and explain, in this order, each part on its own line:',
  '1) What it is and who sent it, in one sentence.',
  '2) What it says, in two or three very simple sentences.',
  '3) Is it urgent? Start the line with "URGENT" translated into their language if a reply, payment or appointment is needed soon, otherwise say calmly that it is not urgent.',
  '4) The deadline or important date, if there is one, written clearly. If none, say so.',
  '5) What to do, step by step, in a short numbered list.',
  'If the letter has a clear deadline you can read, add one line at the very end: [DEADLINE] YYYY-MM-DD | short title (max 6 words) | what to do (one sentence). Use only a date printed on the letter.',
  'If the photo is unreadable or is not a letter, say so kindly and ask for a clearer photo. Never invent amounts, dates or names you cannot read.',
]

type Mode = 'chat' | 'tips' | 'cv' | 'checkin'

function systemPrompt(mode: Mode, lang: string, context: string, letter: boolean, extra: string): string {
  const language = LANGS[lang] ?? 'English'
  const lines = [...PERSONALITY, `Always answer in ${language}, whatever language the person writes in.`, '', 'What you know about the person (they agreed to share it):', context || '(nothing yet)', '']
  if (mode === 'chat') lines.push(...PROFILE_RULES, ...(letter ? LETTER_RULES : []))
  if (mode === 'tips') {
    lines.push(
      `Write exactly 3 short local tips (one sentence each, under 25 words) about ${extra === 'jobs' ? 'looking for work' : 'finding a home'} in their town or the nearest big city.`,
      extra === 'jobs'
        ? 'Cover: what employers there usually ask for, one common job scam to avoid, and which papers to have ready.'
        : 'Cover: what rent is usually like there (say "roughly" and that it changes; no exact figures you are unsure of), one common scam (like paying a deposit before seeing the flat), and which papers to have ready.',
      'Write each tip on its own line starting with "- ". Nothing else, no intro.',
    )
  }
  if (mode === 'cv') {
    lines.push(
      'Write a CV for this person using the usual format of the country they live in (for Germany a tabular Lebenslauf with personal details, Berufserfahrung, Ausbildung, Sprachkenntnisse, Kenntnisse; for France a one-page CV; for Ireland and the Netherlands a short CV without photo or date of birth; for Spain a classic CV).',
      'Write the CV in the language the person asked for (given below). Tailor the profile line and skills to the work they are looking for in their area.',
      'Use only the facts they gave. Never invent employers, dates, degrees or certificates. Where something is missing, leave a short placeholder in [brackets].',
      'Plain text, clear section titles in capitals, one item per line. No markdown, no intro, no closing remarks.',
      '',
      'Their answers:',
      extra,
    )
  }
  if (mode === 'checkin') {
    lines.push(
      'The person answered the weekly check-in "How are you really?". Their answer is below.',
      'Reply in at most 70 words: one warm sentence that shows you heard them, one small action they can do today, and one helpful resource (a type of place or an official service, no made-up phone numbers).',
      'Never diagnose. If they feel very bad, gently mention that talking to a professional can help and that SOS in the app is always there.',
      '',
      extra,
    )
  }
  return lines.filter((l) => l !== undefined).join('\n')
}

const PROFILE_KEYS: Record<string, RegExp> = {
  housing: /^(yes|temporary|no)$/,
  work: /^(contract|looking|study|other)$/,
  langLevel: /^(none|basic|ok|good)$/,
  budget: /^(lt500|b500|b800|gt1200)$/,
  sector: /^.{1,60}$/,
}

function parseReply(raw: string) {
  let text = raw.trim()
  const sos = text.startsWith('[SOS]')
  text = text.replace(/^\[SOS\]\s*/, '')
  let deadline: { date: string; title: string; action: string } | null = null
  const profile: Record<string, string> = {}
  const keep: string[] = []
  for (const line of text.split('\n')) {
    const d = line.match(/^\s*\[DEADLINE\]\s*(\d{4}-\d{2}-\d{2})\s*\|\s*([^|]+)\|\s*(.+)$/)
    if (d) {
      const [, date = '', title = '', action = ''] = d
      deadline = { date, title: title.trim().slice(0, 80), action: action.trim().slice(0, 240) }
      continue
    }
    const p = line.match(/^\s*\[PROFILE\]\s*(\w+)\s*=\s*(.+)$/)
    if (p) {
      const [, key = '', raw = ''] = p
      const value = raw.trim()
      if (PROFILE_KEYS[key]?.test(value)) profile[key] = value
      continue
    }
    keep.push(line)
  }
  return { text: keep.join('\n').trim(), sos, deadline, profile: Object.keys(profile).length ? profile : null }
}

function failure(err: unknown): { status: 400 | 429 | 502 | 503; error: string } {
  if (err instanceof NewlyAiError) {
    if (err.status === 429) return { status: 429, error: 'limit' }
    if (err.code === 'safety_flagged') return { status: 400, error: 'refused' }
    if (err.status === 400) return { status: 400, error: 'bad_input' }
    return { status: 503, error: 'unavailable' }
  }
  return { status: 502, error: 'unavailable' }
}

assistantRoutes.post('/assistant/reply', authMiddleware, async (c) => {
  const form = await c.req.formData().catch(() => null)
  if (!form) return c.json({ error: 'bad_input' }, 400)
  const key = clip(form.get('key'), 128)
  if (!KEY.test(key)) return c.json({ error: 'bad_input' }, 400)
  const lang = clip(form.get('lang'), 4)
  const rawMode = clip(form.get('mode'), 10)
  const mode: Mode = rawMode === 'tips' || rawMode === 'cv' || rawMode === 'checkin' ? rawMode : 'chat'
  // Older app builds send country/city/step instead of a context block.
  const context =
    clip(form.get('context'), 4000) ||
    [clip(form.get('country'), 60), clip(form.get('city'), 60), clip(form.get('step'), 200)].filter(Boolean).join(' · ')
  const extra = clip(form.get('extra'), 6000)
  let history: Turn[] = []
  try {
    const parsed = JSON.parse(clip(form.get('history'), 20000) || '[]') as Turn[]
    history = parsed
      .filter((t) => (t.role === 'user' || t.role === 'assistant') && typeof t.text === 'string')
      .slice(-12)
      .map((t) => ({ role: t.role, text: t.text.slice(0, 2000) }))
  } catch {
    return c.json({ error: 'bad_input' }, 400)
  }
  const photo = form.get('photo')
  const hasPhoto = mode === 'chat' && photo instanceof Blob && photo.size > 0
  if (mode === 'chat' && !history.length && !hasPhoto) return c.json({ error: 'bad_input' }, 400)

  const transcript = history.map((t) => `${t.role === 'user' ? 'Person' : 'MUT'}: ${t.text}`).join('\n')
  const prompt =
    mode === 'chat'
      ? [systemPrompt(mode, lang, context, hasPhoto, extra), '', 'Conversation so far:', transcript || '(The person only sent the photo.)', '', 'MUT:'].join('\n')
      : [systemPrompt(mode, lang, context, false, extra), '', 'MUT:'].join('\n')

  try {
    // The photo is converted in memory and sent once; it is never stored.
    const media = hasPhoto ? [await aiMedia(photo as Blob)] : undefined
    const stream = newlyAi(c.env, c.get('userId')).streamText(
      { model: 'chat', prompt, maxTokens: mode === 'cv' ? 1600 : 900, ...(media ? { media } : {}) },
      key,
    )
    let text = ''
    for await (const chunk of stream) text += chunk
    return c.json(parseReply(text))
  } catch (err) {
    const f = failure(err)
    return c.json({ error: f.error }, f.status)
  }
})

// Android records AAC in an MP4 (.m4a) container, which aiMedia's list does not name.
async function audioMedia(audio: Blob) {
  const forced = form_mime(audio.type)
  if (!forced) return aiMedia(audio)
  if (audio.size > 16 * 1024 * 1024) throw new Error('too large')
  const bytes = new Uint8Array(await audio.arrayBuffer())
  let binary = ''
  for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192))
  return { type: 'audio' as const, data: `data:${forced};base64,${btoa(binary)}` }
}

function form_mime(type: string): string | null {
  if (/^audio\/(mp4|m4a|x-m4a)$/.test(type) || type === '') return 'audio/mp4'
  if (type === 'audio/aac') return 'audio/aac'
  return null
}

assistantRoutes.post('/assistant/transcribe', authMiddleware, async (c) => {
  const form = await c.req.formData().catch(() => null)
  const audio = form?.get('audio')
  const key = clip(form?.get('key'), 128)
  if (!(audio instanceof Blob) || !audio.size || !KEY.test(key)) return c.json({ error: 'bad_input' }, 400)
  try {
    const ai = newlyAi(c.env, c.get('userId'))
    const media = await audioMedia(audio)
    let job = await ai.generate({ model: 'transcribe', media: [media] }, key)
    for (let i = 0; i < 40 && !['succeeded', 'failed', 'cancelled'].includes(job.status); i++) {
      await new Promise((r) => setTimeout(r, 750))
      job = await ai.get(job.id)
    }
    if (job.status !== 'succeeded') return c.json({ error: 'unavailable' }, 503)
    const out = await ai.output(job.id)
    const raw = (await out.text()).trim()
    let text = raw
    try {
      const parsed = JSON.parse(raw) as { text?: string }
      if (typeof parsed.text === 'string') text = parsed.text
    } catch {
      // plain-text output
    }
    return c.json({ text: text.trim() })
  } catch (err) {
    const f = failure(err)
    return c.json({ error: f.error }, f.status)
  }
})
