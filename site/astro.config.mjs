// @ts-check
import { defineConfig } from 'astro/config'

// L'URL canonique du site. Surchargeable en CI pour un déploiement de test.
const site = process.env.SITE_URL ?? 'https://ons-abid.github.io'

export default defineConfig({
  site,
  // Des URLs stables et sans ambiguïté : une seule forme par page.
  trailingSlash: 'always',
  build: { format: 'directory' },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    routing: { prefixDefaultLocale: false },
  },
  image: { responsiveStyles: true },
  devToolbar: { enabled: false },
})
