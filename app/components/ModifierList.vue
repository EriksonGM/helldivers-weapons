<script setup lang="ts">
import { price, type Modifier } from '~/data/arsenal'

defineProps<{ label: string; entries: Modifier[] }>()

function requirements(mod: Modifier) {
  return [
    mod.level != null ? 'Nivel ' + mod.level : '',
    mod.cost != null ? price({ currency: 'requisition', amount: mod.cost }) : '',
  ].filter(Boolean).join(' · ')
}
</script>

<template>
  <section class="mod-group">
    <h4>{{ label }}</h4>
    <ul>
      <li v-for="mod in entries" :key="mod.name">
        <a v-if="mod.url" :href="mod.url" target="_blank" rel="noopener noreferrer">{{ mod.name }}</a>
        <strong v-else>{{ mod.name }}</strong>
        <span>{{ requirements(mod) }}</span>
        <em v-if="mod.effect">{{ mod.effect }}</em>
      </li>
    </ul>
  </section>
</template>
