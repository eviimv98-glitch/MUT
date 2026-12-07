import type { CategoryID, Resource } from '@/features/resources/utils/resources';
import { getT } from '@/lib/i18n/strings';

const rc = () => getT().resourcesContent;

export const categoryLabel = (id: CategoryID, en: string) => rc().categories[id]?.label ?? en;
export const categorySub = (id: CategoryID, en: string) => rc().categories[id]?.sub ?? en;
export const resourceName = (r: Resource) => rc().names[r.id] ?? r.name;
export const resourceDescription = (r: Resource) => rc().descriptions[r.id] ?? r.description;
export const priceLabel = (p: Resource['price']) => rc().prices[p] ?? p;
