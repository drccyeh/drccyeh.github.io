import { defineConfig } from 'astro/config';

// 正式網址。買好網域後就用這個。
export default defineConfig({
  site: 'https://drccyeh.github.io', // 買好 drccyeh.com 後改回 https://drccyeh.com
  trailingSlash: 'always',
  build: { format: 'directory' },
});
