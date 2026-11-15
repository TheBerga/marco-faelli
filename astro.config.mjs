// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import { remarkMedia } from './src/lib/remark-media.mjs';

// Set SITE_URL in Vercel once the domain is connected (used for sitemap, RSS and social previews).
const site = process.env.SITE_URL || 'https://www.marcofaelli.com';

// https://astro.build/config
export default defineConfig({
  site,
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  markdown: {
    processor: unified({ remarkPlugins: [remarkMedia] }),
  },
});
