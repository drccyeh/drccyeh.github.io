import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    // 文章摘要：會出現在列表、搜尋結果與給 AI 的資料裡
    summary: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['health-check', 'workplace', 'daily-care', 'notes']),
    tags: z.array(z.string()).default([]),
    // 衛教文章設為 true，會標成醫療網頁（MedicalWebPage）
    medical: z.boolean().default(false),
    // 原本刊在 vocus 的文章，可填原文網址
    originalUrl: z.string().url().optional(),
    placeholder: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
