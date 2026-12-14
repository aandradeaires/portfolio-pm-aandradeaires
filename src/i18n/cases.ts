import { getCollection } from 'astro:content';
import type { Lang } from './ui';

/** Cases do idioma pedido. Inglês fica na pasta raiz; es/ e pt/ nas subpastas. */
export async function getCases(lang: Lang) {
  const all = await getCollection('cases');
  return all
    .filter((c) => (lang === 'en' ? !c.id.includes('/') : c.id.startsWith(`${lang}/`)))
    .map((c) => ({ ...c, slug: c.id.split('/').pop() as string }))
    .sort((a, b) => a.data.order - b.data.order);
}
