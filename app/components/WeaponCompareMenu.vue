<script setup lang="ts">
defineProps<{ name: string; selected: boolean; limitReached: boolean }>()
const emit = defineEmits<{ toggle: [] }>()
const menu = ref<HTMLDetailsElement>()
const summary = ref<HTMLElement>()

function closeMenu() {
  if (menu.value) menu.value.open = false
  summary.value?.focus()
}

function toggleWeapon() {
  emit('toggle')
  closeMenu()
}

function onEscape(event: KeyboardEvent) {
  if (!menu.value?.open) return
  event.preventDefault()
  event.stopPropagation()
  closeMenu()
}
</script>

<template>
  <details ref="menu" name="weapon-compare-menus" class="compare-menu" @keydown.esc="onEscape">
    <summary ref="summary" :aria-label="`Comparar: ${name}${selected ? ' (en comparación)' : ''}`">
      Comparar<span v-if="selected" class="compare-selected"> · Seleccionada</span>
    </summary>
    <div class="compare-menu-options">
      <button class="compare-button" type="button" :disabled="limitReached && !selected" @click="toggleWeapon">
        {{ selected ? 'Quitar de la comparación' : 'Añadir a la comparación' }}
      </button>
      <p v-if="limitReached && !selected">Límite alcanzado. Quita un arma para añadir otra.</p>
    </div>
  </details>
</template>
