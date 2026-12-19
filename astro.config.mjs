import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://fahz061.github.io',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    routing: { prefixDefaultLocale: false },
  },
  output: 'static',
});
