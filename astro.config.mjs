import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.mobilewellnesstouch.co.za',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Keep scripts in files so the Content-Security-Policy can forbid inline scripts.
  vite: { build: { assetsInlineLimit: 0 } },
});
