import type { Profile } from '@/features/journey/types/journey';

const ALLOWED = {
  housing: ['yes', 'temporary', 'no'],
  work: ['contract', 'looking', 'study', 'other'],
  langLevel: ['none', 'basic', 'ok', 'good'],
  budget: ['lt500', 'b500', 'b800', 'gt1200'],
} as const;

type Key = keyof typeof ALLOWED;

/** Only the fields MUT may note from a chat, with values the app understands. */
export function profilePatch(raw: Record<string, string> | null): Partial<Profile> | null {
  if (!raw) return null;
  const patch: Record<string, string> = {};
  for (const key of Object.keys(ALLOWED) as Key[]) {
    const v = raw[key];
    if (v && (ALLOWED[key] as readonly string[]).includes(v)) patch[key] = v;
  }
  const sector = raw.sector?.trim().slice(0, 60);
  if (sector) patch.sector = sector;
  if (Object.keys(patch).length === 0) return null;
  return patch as Partial<Profile>;
}
