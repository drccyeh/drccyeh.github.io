import { SITE, categoryLabel } from '../consts';
import { getPosts, abs } from '../lib';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET() {
  const posts = await getPosts();
  const items = posts.map((p) => {
    const url = abs(`/posts/${p.id}/`);
    return `<item><title>${esc(p.data.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><description>${esc(p.data.summary)}</description><category>${esc(categoryLabel(p.data.category))}</category><pubDate>${p.data.pubDate.toUTCString()}</pubDate><dc:creator>葉嘉琪醫師</dc:creator></item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
<title>${esc(SITE.name)}</title>
<link>${SITE.url}/</link>
<description>${esc(SITE.description)}</description>
<language>zh-TW</language>
<atom:link href="${SITE.url}/rss.xml" rel="self" type="application/rss+xml"/>
${items.join('\n')}
</channel>
</rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
