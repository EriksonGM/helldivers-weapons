<script setup lang="ts">
import type { NuxtError } from '#app'
import { siteName } from '#shared/utils/site'

const props = defineProps<{ error: NuxtError }>()
const title = computed(() => props.error.statusCode === 404 ? 'Página no encontrada' : 'No se pudo abrir la página')
const { app } = useRuntimeConfig()

useSeoMeta({ title: () => `${title.value} - ${siteName}`, robots: 'noindex, follow' })
useHead({ link: [{ rel: 'icon', href: `${app.baseURL}favicon.ico`, type: 'image/x-icon' }] })
</script>

<template>
  <main class="shell catalog-page">
    <p class="library-label">{{ error.statusCode }}</p>
    <h1>{{ title }}</h1>
    <p><a :href="app.baseURL">Volver al Arsenal de Helldivers 2</a></p>
  </main>
</template>
