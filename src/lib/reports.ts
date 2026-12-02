import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';
import { pickLang, baseSlug } from './content-lang';

export type Report = CollectionEntry<'reports'>;
export { baseSlug as reportSlug };

/** Informes del idioma pedido (inglés con fallback al español), recientes primero. */
export async function getReports(lang: Lang = 'es'): Promise<Report[]> {
  const entries = await getCollection('reports', ({ data }) => import.meta.env.DEV || !data.draft);
  return pickLang(entries, lang).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
