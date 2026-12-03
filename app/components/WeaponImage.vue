<script setup lang="ts">
import type { Weapon } from '~/data/arsenal'

defineProps<{ weapon: Pick<Weapon, 'id'>; thumbnail?: boolean }>()

const baseURL = useRuntimeConfig().app.baseURL
</script>

<template>
  <img
    class="weapon-image"
    :class="{ 'weapon-thumbnail': thumbnail }"
    :src="`${baseURL}armas/${weapon.id}.webp`"
    :width="thumbnail ? 64 : 512"
    :height="thumbnail ? 36 : 288"
    alt=""
    loading="lazy"
    decoding="async"
  >
</template>
