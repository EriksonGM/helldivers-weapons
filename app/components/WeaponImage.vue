<script setup lang="ts">
import type { Weapon } from '~/data/arsenal'

defineProps<{
  weapon: Pick<Weapon, 'id'>
  thumbnail?: boolean
  loading?: 'lazy' | 'eager'
  alt?: string
}>()

const baseURL = useRuntimeConfig().app.baseURL
</script>

<template>
  <img
    class="weapon-image"
    :class="{ 'weapon-thumbnail': thumbnail }"
    :src="`${baseURL}armas/${weapon.id}.webp`"
    width="512"
    height="288"
    :alt="alt ?? ''"
    :loading="loading ?? 'lazy'"
    decoding="async"
  >
</template>
