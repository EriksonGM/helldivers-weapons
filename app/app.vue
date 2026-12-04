<script setup lang="ts">
const { app } = useRuntimeConfig()
const { locale } = useI18n()

useHead({
  htmlAttrs: { lang: () => locale.value },
  link: [
    { rel: 'icon', type: 'image/x-icon', href: `${app.baseURL}favicon.ico`, sizes: '16x16 32x32 48x48 64x64 128x128 256x256' },
    { rel: 'apple-touch-icon', href: `${app.baseURL}apple-touch-icon.png`, sizes: '180x180' },
  ],
})
</script>

<template>
  <NuxtPage />
</template>
