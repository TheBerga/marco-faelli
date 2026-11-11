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
  // The hidden page /un-secolo-denso-di-eventi is reachable only by direct link: keep it out of the sitemap.
  integrations: [sitemap({ filter: (page) => !page.includes('/un-secolo-denso-di-eventi') })],
  devToolbar: { enabled: false },
  markdown: {
    processor: unified({ remarkPlugins: [remarkMedia] }),
  },
});
