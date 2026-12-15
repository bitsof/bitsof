// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel';
import rehypeCompareArticle from './src/lib/rehype-compare-article.mjs';

// https://astro.build/config
export default defineConfig({
  markdown: { rehypePlugins: [rehypeCompareArticle] },
  site: 'https://www.bitsof.work',
  // Static by default (pages are prerendered). Only src/pages/api/callback.ts opts out with `prerender = false`.
  output: 'static',
  adapter: vercel(),
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/drafts/'),
      // Vercel serves trailingSlash:false, so list the no-slash URLs (homepage keeps its slash).
      serialize: (item) => {
        item.url = item.url.replace(/(?<=.)\/$/, '').replace(/^(https?:\/\/[^/]+)$/, '$1/');
        return item;
      },
    }),
    tailwind(),
  ],
  vite: {
    // Add support for importing images
    assetsInclude: ['**/*.jpg', '**/*.png', '**/*.gif', '**/*.svg', '**/*.webp'],
  },
  // Image optimization
  image: {
    domains: ['www.bitsof.work'],
    // Optimize for better performance
    service: {
      // Optimize images uploaded to the project
      entrypoint: 'astro/assets/services/sharp',
    },
  },
});
