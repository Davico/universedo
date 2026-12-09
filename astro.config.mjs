import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.universedo.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !/\/(hvala|en\/thanks)\/$/.test(page),
      i18n: { defaultLocale: 'sr', locales: { sr: 'sr-Latn', en: 'en' } },
    }),
  ],
});
