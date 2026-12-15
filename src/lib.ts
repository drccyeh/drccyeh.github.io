import { getCollection } from 'astro:content';
import { SITE } from './consts';

export async function getPosts() {
  const all = await getCollection('posts', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const abs = (path: string) => new URL(path, SITE.url).href;

export const fmtDate = (d: Date) =>
  `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日`;

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
