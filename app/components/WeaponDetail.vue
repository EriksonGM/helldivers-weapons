<script setup lang="ts">
import { weaponPath } from '#shared/utils/site'
import { categories, type Modifier, type Weapon } from '~/data/arsenal'

const props = defineProps<{ weapon: Weapon | null; patterns: Modifier[]; compared: boolean; comparisonFull: boolean }>()
const emit = defineEmits<{ close: []; toggleComparison: [weapon: Weapon] }>()
const detail = ref<HTMLDialogElement>()

watch(() => props.weapon, (weapon) => {
  if (weapon && !detail.value?.open) {
    detail.value?.showModal()
  }
}, { flush: 'post' })
</script>

<template>
  <dialog ref="detail" aria-labelledby="weapon-title" @click.self="detail?.close()" @close="emit('close')">
    <div v-if="weapon" class="dialog-inner" :key="weapon.id">
      <div class="dialog-top">
        <p class="library-label">{{ categories[weapon.category] }} / {{ weapon.subtype }}</p>
        <form method="dialog"><button class="close" aria-label="Cerrar detalles">×</button></form>
      </div>
      <h2 id="weapon-title">{{ weapon.name }}</h2>
      <WeaponProfile :weapon="weapon" :patterns="patterns">
        <template #actions>
          <WeaponCompareMenu :name="weapon.name" :selected="compared" :limit-reached="comparisonFull" @toggle="emit('toggleComparison', weapon)" />
          <NuxtLink class="profile-permalink" :to="weaponPath(weapon.id)" @click="detail?.close()">Abrir ficha en su propia página</NuxtLink>
        </template>
      </WeaponProfile>
    </div>
  </dialog>
</template>
