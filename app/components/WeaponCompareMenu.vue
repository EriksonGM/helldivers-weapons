<script setup lang="ts">
defineProps<{ name: string; selected: boolean; limitReached: boolean }>()
const { t } = useI18n()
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
    <summary ref="summary" :aria-label="t(selected ? 'compare.menuSelected' : 'compare.menuFor', { name })">
      {{ t('compare.menu') }}<span v-if="selected" class="compare-selected"> · {{ t('compare.selected') }}</span>
    </summary>
    <div class="compare-menu-options">
      <button class="compare-button" type="button" :disabled="limitReached && !selected" @click="toggleWeapon">
        {{ t(selected ? 'compare.remove' : 'compare.add') }}
      </button>
      <p v-if="limitReached && !selected">{{ t('compare.limit') }}</p>
    </div>
  </details>
</template>
