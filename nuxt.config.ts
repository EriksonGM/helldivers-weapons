export default defineNuxtConfig({
  css: ['~/assets/styles.css'],
  devtools: { enabled: false },
  runtimeConfig: {
    public: { siteUrl: '' },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'es' },
      meta: [
        { name: 'theme-color', content: '#111413' },
      ],
    },
  },
})
