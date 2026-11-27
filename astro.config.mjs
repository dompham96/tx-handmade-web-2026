import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const base = process.env.BASE_PATH ?? '/tx-handmade-web-2026';

export default defineConfig({
  site: 'https://dompham96.github.io',
  base,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  image: {
    service: {
      entrypoint: 'astro/assets/services/noop',
    },
  },
});
