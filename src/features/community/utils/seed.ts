import type { Author, Comment, Person, Post } from '@/features/community/types/community';

const H = 3600000;

export const AUTHORS: Record<string, Author> = {
  lena: { name: 'Lena M.', avatar: 'lena', role: 'Traveler' },
  david: { name: 'David K.', avatar: 'david', role: 'Volunteer', verified: true },
  mai: { name: 'Mai S.', avatar: 'mai', role: 'Traveler' },
  amara: { name: 'Amara O.', avatar: 'amara', role: 'Volunteer', verified: true },
  tomas: { name: 'Tomás R.', avatar: 'tomas', role: 'Traveler' },
  sofia: { name: 'Sofía L.', avatar: 'sofia', role: 'Traveler' },
};

export function seedPosts(): Post[] {
  const now = Date.now();
  return [
    {
      id: 'p1',
      author: AUTHORS.lena,
      createdAt: now - 2 * H,
      title: 'Best neighbourhoods in {city} for long stays?',
      body: "I'll be in {city} for 3 months and looking for a safe, walkable area. Any tips?",
      likes: 24,
    },
    {
      id: 'p2',
      author: AUTHORS.david,
      createdAt: now - 5 * H,
      title: 'Volunteering at urban gardens',
      body: 'Just finished a week at a community garden. Incredible experience, and a lovely way to meet neighbours.',
      likes: 37,
    },
    {
      id: 'p3',
      author: AUTHORS.mai,
      createdAt: now - 26 * H,
      title: 'How did you get your first appointment?',
      body: 'Every slot is taken for weeks. What worked for you to get an earlier date at the citizen office?',
      likes: 52,
    },
    {
      id: 'p4',
      author: AUTHORS.amara,
      createdAt: now - 50 * H,
      title: 'Feeling lonely in the first weeks is normal',
      body: 'I volunteer with newcomers. If the first month feels heavy, you are not doing it wrong. Small routines help a lot.',
      likes: 88,
    },
    {
      id: 'p5',
      author: AUTHORS.tomas,
      createdAt: now - 72 * H,
      title: 'Which bank opened an account without payslips?',
      body: 'I just arrived and have no work contract yet. Which banks accepted you with only a passport and registration?',
      likes: 19,
    },
  ];
}

export function seedComments(): Record<string, Comment[]> {
  const now = Date.now();
  return {
    p1: [
      { id: 'c1', author: AUTHORS.amara, createdAt: now - H, body: 'Look for areas close to a tram line. Visit at night before signing anything.' },
      { id: 'c2', author: AUTHORS.tomas, createdAt: now - 0.5 * H, body: 'I loved living near the canal. Quiet and friendly.' },
    ],
    p2: [{ id: 'c3', author: AUTHORS.mai, createdAt: now - 3 * H, body: 'How did you find it? I would love to join.' }],
    p3: [
      { id: 'c4', author: AUTHORS.david, createdAt: now - 20 * H, body: 'Check at 7 am, cancelled slots appear then. It worked for me in 4 days.' },
      { id: 'c5', author: AUTHORS.sofia, createdAt: now - 10 * H, body: 'Some smaller towns nearby have free slots too. Ask if you can go there.' },
    ],
    p4: [{ id: 'c6', author: AUTHORS.lena, createdAt: now - 40 * H, body: 'Thank you. I needed to read this today.' }],
    p5: [],
  };
}

export const PEOPLE: Person[] = [
  { id: 'lena', author: AUTHORS.lena, shared: 3, bio: 'Designer, arriving next month. Loves markets and long walks.', languages: ['English', 'German'] },
  { id: 'david', author: AUTHORS.david, shared: 2, bio: 'Has lived here 6 years. Helps with forms and first appointments.', languages: ['English', 'Spanish'] },
  { id: 'mai', author: AUTHORS.mai, shared: 4, bio: 'Studying a master. Looking for a language partner.', languages: ['English', 'Chinese'] },
  { id: 'amara', author: AUTHORS.amara, shared: 2, bio: 'Volunteer at a newcomer centre. Here to listen.', languages: ['English', 'French'] },
  { id: 'sofia', author: AUTHORS.sofia, shared: 3, bio: 'Nurse, moved alone last year. Happy to share what helped.', languages: ['Spanish', 'Portuguese'] },
  { id: 'tomas', author: AUTHORS.tomas, shared: 1, bio: 'Just arrived. Cooking, football and quiet cafés.', languages: ['Spanish', 'English'] },
];

export const COMMUNITY_RULES = [
  'Be kind. Everyone here is starting over.',
  'Never share passport numbers, addresses or bank details in public.',
  'No selling, no paid "fast appointments". They are often scams.',
  'Report anything that feels unsafe. We review it.',
];
