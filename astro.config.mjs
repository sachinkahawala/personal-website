// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';
import tailwindcss from '@tailwindcss/vite';
import { remarkReadingTime } from './src/lib/remark-reading-time.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.coldforge.me',
  redirects: {
    '/papers': '/research',
  },
  integrations: [
    mdx(),
    sitemap(),
    icon({ include: { lucide: ['*'] } }),
  ],
  markdown: {
    remarkPlugins: [remarkReadingTime],
    shikiConfig: {
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-default' },
      wrap: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
    ssr: { noExternal: ['astro-icon'] },
  },
});
