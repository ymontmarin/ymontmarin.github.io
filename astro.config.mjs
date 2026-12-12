import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://ymontmarin.github.io',
  integrations: [
    mdx(),
    // Leave the redirect stubs (old Jekyll URLs) out of the sitemap.
    sitemap({ filter: (page) => !/\/(about|publications|teaching|cv)\/$/.test(page) }),
  ],
  markdown: { remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] },
  redirects: { '/about': '/', '/publications': '/papers/', '/teaching': '/#teaching', '/cv': '/Yann_de_Mont-Marin_CV.pdf' },
});
