export default defineNuxtConfig({
  server: { builder: 'vite' },
  css: ['~/assets/styles.css'],
  devtools: { enabled: false },
  app: {
    head: {
      htmlAttrs: { lang: 'es' },
      title: 'Arsenal de Helldivers 2',
      meta: [
        { name: 'description', content: 'Compara el daño, la munición, la cadencia, los costos y los accesorios de las armas de Helldivers 2.' },
      ],
    },
  },
})
