# Dr. Livia's Memos 嘉琪醫師隨手記（drccyeh.com）

用 Astro 做的靜態網站：每一頁在建置時就產生完整 HTML，AI 和搜尋引擎不用執行程式就讀得到內容。

## 新增文章
在 `src/content/posts/` 加一個 `.md` 檔，開頭填：

```
---
title: 文章標題
summary: 兩三句話的摘要（會給 AI 和搜尋引擎看）
pubDate: 2027-01-01
category: health-check   # health-check / workplace / daily-care / notes
tags: [標籤一, 標籤二]
medical: true            # 衛教文章設 true
originalUrl: https://vocus.cc/...   # 從 vocus 搬來的文章才填
---
```

## 給 AI 讀的設定
- 每頁有 schema.org 結構化資料（作者 Person、文章 Article、衛教頁 MedicalWebPage）
- `/llms.txt`、`/llms-full.txt`：給 AI 的網站說明與全文
- 每篇文章另有 Markdown 版：`/posts/<文章>.md`
- `/sitemap.xml`、`/rss.xml`
- `/robots.txt`：允許搜尋引擎與常見 AI 爬蟲

## 指令
- `npm install`：安裝
- `npm run dev`：本機預覽
- `npm run build`：建置到 `dist/`，接著用 Pagefind 把文章內文做成站內搜尋索引（`dist/pagefind/`，搜尋頁在 `/search/`）

`.github/workflows/deploy.yml` 會在推上 GitHub 後自動發布到 GitHub Pages。買好 drccyeh.com 後：加 `public/CNAME`（內容一行 drccyeh.com），並把 astro.config.mjs、src/consts.ts、public/robots.txt 裡的網址改回 https://drccyeh.com。
