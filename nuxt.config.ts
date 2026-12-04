import { defaultLocale, locales } from './shared/locales'

export default defineNuxtConfig({
  modules: ['@nuxtjs/i18n'],
  i18n: {
    defaultLocale,
    locales: locales.map(locale => ({ ...locale })),
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
  },
  css: ['~/assets/styles.css'],
  devtools: { enabled: false },
  runtimeConfig: {
    public: { siteUrl: '' },
  },
  app: {
    head: {
      meta: [
        { name: 'theme-color', content: '#111413' },
      ],
    },
  },
})
