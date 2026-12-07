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

function systemPrompt(lang: string, country: string, city: string, step: string, letter: boolean): string {
  const language = LANGS[lang] ?? 'English'
  const base = [
    'You are MUT, a warm, calm and human helper for someone who has just moved alone to another country in Europe.',
    `Always answer in ${language}, whatever language the person writes in.`,
    `They are moving to or living in: ${country || 'Europe'}${city ? `, ${city}` : ''}.`,
    step ? `Where they are in their moving plan right now: ${step}.` : '',
    'Use very simple, short sentences and everyday words, as if talking to a friend who may not read much. No jargon; if you must use an official word, explain it in a few words.',
    'Be kind and encouraging. Give concrete next steps as a short numbered list when it helps. Keep answers short (under 180 words) unless asked for more.',
    'Name the real official office or website for their country when you know it, and say to confirm with that office.',
    'You give general guidance only. You are not a lawyer, doctor or official service.',
    'If the person mentions danger, violence, abuse, wanting to hurt themselves, a medical emergency or being in crisis, start your answer with the exact token [SOS] and tell them to call 112 now.',
    'Do not use markdown headings, tables or bold. Plain text and simple numbered lists only.',
  ]
  if (letter) {
    base.push(
      'The person sent a photo of a letter or official document. Read it and explain, in this order, each part on its own line:',
      '1) What it is and who sent it, in one sentence.',
      '2) What it says, in two or three very simple sentences.',
      '3) Is it urgent? Start the line with "URGENT" translated into their language if a reply, payment or appointment is needed soon, otherwise say calmly that it is not urgent.',
      '4) The deadline or important date, if there is one, written clearly. If none, say so.',
      '5) What to do, step by step, in a short numbered list.',
      'If the photo is unreadable or is not a letter, say so kindly and ask for a clearer photo. Never invent amounts, dates or names you cannot read.',
    )
  }
  return base.filter(Boolean).join('\n')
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
  const country = clip(form.get('country'), 60)
  const city = clip(form.get('city'), 60)
  const step = clip(form.get('step'), 200)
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
  const hasPhoto = photo instanceof Blob && photo.size > 0
  if (!history.length && !hasPhoto) return c.json({ error: 'bad_input' }, 400)

  const transcript = history
    .map((t) => `${t.role === 'user' ? 'Person' : 'MUT'}: ${t.text}`)
    .join('\n')
  const prompt = [
    systemPrompt(lang, country, city, step, hasPhoto),
    '',
    'Conversation so far:',
    transcript || '(The person only sent the photo.)',
    '',
    'MUT:',
  ].join('\n')

  try {
    // The photo is converted in memory and sent once; it is never stored.
    const media = hasPhoto ? [await aiMedia(photo as Blob)] : undefined
    const stream = newlyAi(c.env, c.get('userId')).streamText(
      { model: 'chat', prompt, maxTokens: 900, ...(media ? { media } : {}) },
      key,
    )
    let text = ''
    for await (const chunk of stream) text += chunk
    text = text.trim()
    const sos = text.startsWith('[SOS]')
    return c.json({ text: text.replace(/^\[SOS\]\s*/, ''), sos })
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
