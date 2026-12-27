import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// SITE_URL e BASE_PATH são definidos pelo workflow do GitHub Actions.
// Rodando localmente, os padrões abaixo funcionam sem configurar nada.
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.github.io',
  base: process.env.BASE_PATH || '/',
  integrations: [mdx()],
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: true,
    },
  },
});
