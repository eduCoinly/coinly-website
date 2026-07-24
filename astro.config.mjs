// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// TODO(anu): once you buy the real domain, replace `site` below.
// The sitemap + canonical URLs are generated from it.
export default defineConfig({
  site: 'https://coinly-site.vercel.app',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
