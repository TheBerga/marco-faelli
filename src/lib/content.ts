import { getCollection } from 'astro:content';
import { today } from './date';

export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.bozza);
  return posts.sort((a, b) => b.data.data.localeCompare(a.data.data));
}

export async function getLibri() {
  const libri = await getCollection('libri');
  return libri.sort((a, b) => a.data.ordine - b.data.ordine);
}

/** Events split at build time; the page re-checks the dates in the browser so the split never goes stale. */
export async function getEventi() {
  const eventi = await getCollection('eventi');
  const oggi = today();
  const fine = (evento: (typeof eventi)[number]) => evento.data.data_fine ?? evento.data.data;
  return {
    prossimi: eventi.filter((e) => fine(e) >= oggi).sort((a, b) => a.data.data.localeCompare(b.data.data)),
    passati: eventi.filter((e) => fine(e) < oggi).sort((a, b) => b.data.data.localeCompare(a.data.data)),
  };
}
