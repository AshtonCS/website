import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
export type PostType = Post['data']['type'];

/** Each page's highlight colour (CSS variable names live in global.css). */
export const pages = [
  { key: 'about', label: 'About', href: '/about/' },
  { key: 'posts', label: 'Posts', href: '/posts/' },
  { key: 'doodles', label: 'Doodles', href: '/doodles/' },
  { key: 'guestbook', label: 'Guestbook', href: '/guestbook/' },
] as const;

export type PageKey = (typeof pages)[number]['key'] | 'landing' | 'lost';

export const postTypes: { key: PostType; label: string }[] = [
  { key: 'blog', label: 'Blog' },
  { key: 'doodle', label: 'Doodle' },
  { key: 'note', label: 'Note' },
  { key: 'link', label: 'Link' },
];

/** Published posts, newest first. Drafts show up while running locally only. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', (p) => (import.meta.env.PROD ? !p.data.draft : true));
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/** Turns a YouTube or Vimeo link into an embeddable player URL. */
export function embedUrl(url: string | undefined): string | null {
  if (!url) return null;
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;
  return null;
}

export function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}
