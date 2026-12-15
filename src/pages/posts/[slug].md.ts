import { categoryLabel } from '../../consts';
import { getPosts, abs, isoDate } from '../../lib';

// 每篇文章的純文字 Markdown 版，讓 AI 直接讀
export async function getStaticPaths() {
  const posts = await getPosts();
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}

export async function GET({ props }: { props: any }) {
  const p = props.post;
  const d = p.data;
  const md = `# ${d.title}\n\n> ${d.summary}\n\n- 作者：葉嘉琪醫師（家庭醫學科專科醫師）\n- 分類：${categoryLabel(d.category)}\n- 發布：${isoDate(d.pubDate)}${d.updatedDate ? `\n- 更新：${isoDate(d.updatedDate)}` : ''}\n- 網頁版：${abs(`/posts/${p.id}/`)}\n\n${(p.body ?? '').trim()}\n\n---\n本文為一般健康衛教，不能取代醫師的個別診療。\n`;
  return new Response(md, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
