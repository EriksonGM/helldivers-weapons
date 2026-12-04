<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError<{ weaponMissing?: boolean }> }>()
const { t, locale } = useI18n()
const localePath = useLocalePath()
const title = computed(() => t(props.error.statusCode !== 404 ? 'error.generic' : props.error.data?.weaponMissing ? 'error.weaponMissing' : 'error.notFound'))
const { app } = useRuntimeConfig()

useSeoMeta({ title: () => `${title.value} - ${t('site.name')}`, robots: 'noindex, follow' })
useHead({ htmlAttrs: { lang: () => locale.value }, link: [{ rel: 'icon', href: `${app.baseURL}favicon.ico`, type: 'image/x-icon' }] })
</script>

<template>
  <main class="shell catalog-page">
    <p class="library-label">{{ error.statusCode }}</p>
    <h1>{{ title }}</h1>
    <p><NuxtLink :to="localePath('/')">{{ t('error.back', { site: t('site.name') }) }}</NuxtLink></p>
  </main>
</template>
