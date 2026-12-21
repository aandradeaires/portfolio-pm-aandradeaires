import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TROQUE pelo endereço final do site (o que a Vercel der, ou seu domínio).
// Ele é usado no sitemap, no link canônico e nas prévias de compartilhamento.
export default defineConfig({
  site: 'https://portfolio-techproduct-amandaaires.vercel.app',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es', pt: 'pt-BR' } },
    }),
  ],
});
