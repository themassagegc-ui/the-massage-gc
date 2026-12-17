// @ts-check
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// URL pública del sitio: se usa para canonical, hreflang, sitemap, OG y JSON-LD.
// En Cloudflare Pages, define SITE_URL cuando tengas el dominio final.
const site = process.env.SITE_URL ?? 'https://the-massage-gc.pages.dev';

// https://astro.build/config
export default defineConfig({
  site,
  compressHTML: true,
  prefetch: false,
  vite: {
    plugins: [tailwindcss()],
  },
});
