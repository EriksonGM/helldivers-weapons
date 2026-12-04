<script setup lang="ts">
import { locales } from '#shared/locales'

const { locale, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const localePath = useLocalePath()
const current = computed(() => locales.find(item => item.code === locale.value))
const menu = ref<HTMLDetailsElement>()
</script>

<template>
  <details ref="menu" class="language-switcher" @keydown.esc="menu?.removeAttribute('open')">
    <summary :aria-label="t('site.language')" :lang="current?.code">{{ current?.name }}</summary>
    <ul :aria-label="t('site.language')">
      <li v-for="item in locales" :key="item.code" :lang="item.code">
        <span v-if="item.code === locale" aria-current="true">{{ item.name }}</span>
        <NuxtLink v-else :to="switchLocalePath(item.code) || localePath('/', item.code)" :hreflang="item.language" no-prefetch @click="menu?.removeAttribute('open')">
          {{ item.name }}
        </NuxtLink>
      </li>
    </ul>
  </details>
</template>
