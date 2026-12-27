import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mfoll.github.io',
  output: 'static',
  integrations: [sitemap({ filter: page => !page.endsWith('/404.html') })],
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'never' },
});
