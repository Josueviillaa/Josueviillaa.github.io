import { withBase } from './url';
import type { Lang } from '../i18n';

export interface CollectionItem {
  title: string;
  /** Ruta interna, p. ej. "/writeups/scaffold/". */
  path: string;
}

/**
 * JSON-LD para páginas de listado: CollectionPage + ItemList + BreadcrumbList.
 * Ayuda a buscadores y a asistentes de IA a entender qué contiene el índice
 * y cuáles son sus elementos canónicos.
 */
export function collectionLd(opts: {
  lang: Lang;
  name: string;
  description: string;
  path: string;
  siteUrl: string;
  items: CollectionItem[];
}) {
  const { lang, name, description, path, siteUrl, items } = opts;
  const abs = (p: string) => new URL(withBase(p), siteUrl).href;
  const pageUrl = abs(path);
  const homeUrl = abs('/');

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name,
      description,
      url: pageUrl,
      inLanguage: lang === 'en' ? 'en-US' : 'es-ES',
      isPartOf: { '@type': 'WebSite', url: homeUrl },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: items.length,
        itemListElement: items.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.title,
          url: abs(item.path),
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: lang === 'en' ? 'Home' : 'Inicio', item: homeUrl },
        { '@type': 'ListItem', position: 2, name, item: pageUrl },
      ],
    },
  ];
}
