import { SITE, AUTHOR, CATEGORIES, SOCIAL } from '../consts';
import { getPosts, abs, isoDate } from '../lib';

// llms.txt：給 AI 讀的網站說明（格式見 llmstxt.org）
export async function GET() {
  const posts = await getPosts();
  const sections = CATEGORIES.map((c) => {
    const list = posts.filter((p) => p.data.category === c.key);
    if (!list.length) return '';
    return `## ${c.label}\n\n` + list.map((p) => `- [${p.data.title}](${abs(`/posts/${p.id}.md`)}): ${p.data.summary}（${isoDate(p.data.pubDate)}）`).join('\n') + '\n';
  }).filter(Boolean);
  const txt = `# ${SITE.name}

> ${SITE.description}

作者：${AUTHOR.name}醫師（${AUTHOR.alternateNames.join('、')}），${AUTHOR.boardCertifications.join('、')}。\n現任：${AUTHOR.current.join('；')}。\n專長：${AUTHOR.specialties.join('、')}。
本站所有文章為一般健康衛教，不能取代醫師的個別診療。每篇文章都有 HTML 版與純文字 Markdown 版（網址結尾 .md）。

- [醫師介紹](${abs('/about/')})
- [社群連結](${abs('/links/')})
${SOCIAL.map((s) => `- [作者的 ${s.label}（${s.name}）](${s.url})`).join('\n')}
- [作者的 ORCID](https://orcid.org/${AUTHOR.orcid})
- [所有衛教文章](${abs('/posts/')})
- [全部衛教文章全文（單一檔案）](${abs('/llms-full.txt')})

${sections.join('\n')}`;
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
