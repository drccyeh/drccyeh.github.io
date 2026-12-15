import { SITE, categoryLabel } from '../consts';
import { getPosts, abs, isoDate } from '../lib';

export async function GET() {
  const posts = await getPosts();
  const parts = posts.map((p) => `# ${p.data.title}\n\n網址：${abs(`/posts/${p.id}/`)}\n作者：葉嘉琪醫師（家庭醫學科專科醫師）\n分類：${categoryLabel(p.data.category)}\n發布：${isoDate(p.data.pubDate)}${p.data.updatedDate ? `\n更新：${isoDate(p.data.updatedDate)}` : ''}\n摘要：${p.data.summary}\n\n${(p.body ?? '').trim()}\n`);
  return new Response(`# ${SITE.name}：全部衛教文章\n\n${parts.join('\n---\n\n')}`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
