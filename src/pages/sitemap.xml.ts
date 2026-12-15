import { CATEGORIES } from '../consts';
import { getPosts, abs, isoDate } from '../lib';

export async function GET() {
  const posts = await getPosts();
  const latest = posts[0] ? isoDate(posts[0].data.updatedDate ?? posts[0].data.pubDate) : undefined;
  const urls: { loc: string; lastmod?: string }[] = [
    { loc: abs('/'), lastmod: latest },
    { loc: abs('/about/') },
    { loc: abs('/links/') },
    { loc: abs('/posts/'), lastmod: latest },
    ...CATEGORIES.map((c) => ({ loc: abs(`/categories/${c.key}/`) })),
    ...posts.map((p) => ({ loc: abs(`/posts/${p.id}/`), lastmod: isoDate(p.data.updatedDate ?? p.data.pubDate) })),
  ];
  const body = urls.map((u) => `<url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
