<script setup lang="ts">
import type { Modifier } from '~/data/arsenal'

defineProps<{ label: string; entries: Modifier[]; heading?: 'h3' | 'h4' }>()
const { t, text, number, price } = useCatalogFormat()

function requirements(mod: Modifier) {
  return [
    mod.level != null ? t('profile.level', { level: number(mod.level) }) : '',
    mod.cost != null ? price({ currency: 'requisition', amount: mod.cost }) : '',
  ].filter(Boolean).join(' · ')
}
</script>

<template>
  <section class="mod-group">
    <component :is="heading ?? 'h4'" class="mod-group-title">{{ label }}</component>
    <ul>
      <li v-for="mod in entries" :key="mod.name">
        <a v-if="mod.url" :href="mod.url" target="_blank" rel="noopener noreferrer">{{ mod.name }}</a>
        <strong v-else>{{ mod.name }}</strong>
        <span>{{ requirements(mod) }}</span>
        <em v-if="mod.effect">{{ text(mod.effect) }}</em>
      </li>
    </ul>
  </section>
</template>
