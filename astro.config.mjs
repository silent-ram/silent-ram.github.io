import { defineConfig } from 'astro/config';

// 用户站点部署：仓库 silent-ram.github.io → https://silent-ram.github.io
export default defineConfig({
  site: 'https://silent-ram.github.io',
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});
