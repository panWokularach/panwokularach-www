// Pomocnicze funkcje bloga: daty po polsku, segmenty, kolory.
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export async function allPosts(): Promise<Post[]> {
  const posts = await getCollection('blog');
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

const fmt = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Warsaw' });
export const plDate = (d: Date) => fmt.format(d);

export const SEG = {
  b2b: { label: 'Producenci i dystrybutorzy', color: '#1238F0', text: '#1238F0' },
  sklep: { label: 'Sklepy internetowe', color: '#FF3B1F', text: '#c42a12' },
  both: { label: 'B2B i sklepy', color: '#111', text: '#555' },
} as const;

export const postUrl = (p: Post) => `/${p.id}/`;
