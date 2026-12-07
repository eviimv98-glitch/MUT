import { COMMUNITY_RULES } from '@/features/community/utils/seed';
import { getT } from '@/lib/i18n/strings';

const cc = () => getT().communityContent;

export const postTitle = (id: string, en: string) => cc().posts[id]?.title ?? en;
export const postBody = (id: string, en: string) => cc().posts[id]?.body ?? en;
export const commentBody = (id: string, en: string) => cc().comments[id] ?? en;
export const personBio = (id: string, en: string) => cc().bios[id] ?? en;
export const roleLabel = (role: string) => cc().roles[role] ?? role;
export const communityRules = () => (cc().rules.length ? cc().rules : COMMUNITY_RULES);
