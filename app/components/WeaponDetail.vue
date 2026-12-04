<script setup lang="ts">
import { ammoLabel, categories, damageLabel, number, price, rateLabel, type Modifier, type Weapon } from '~/data/arsenal'

const props = defineProps<{ weapon: Weapon | null; patterns: Modifier[]; compared: boolean; comparisonFull: boolean }>()
const emit = defineEmits<{ close: []; toggleComparison: [weapon: Weapon] }>()
const detail = ref<HTMLDialogElement>()
const groupLabels: Record<string, string> = {
  Optics: 'Miras', Magazine: 'Cargadores', Muzzle: 'Boca del cañón',
  Underbarrel: 'Accesorios bajo el cañón', Ammunition: 'Munición', Stock: 'Culata',
}
const groups = computed(() => {
  const result = new Map<string, Modifier[]>()
  for (const mod of props.weapon?.mods ?? []) {
    const group = mod.group ?? 'Otros'
    if (!result.has(group)) result.set(group, [])
    result.get(group)?.push(mod)
  }
  return result
})
const stats = computed(() => {
  const weapon = props.weapon
  if (!weapon) return []
  return [
    ['Daño base', damageLabel(weapon.damage)],
    [weapon.method === 'loose' ? 'Capacidad interna' : 'Munición por cargador', ammoLabel(weapon, 'cap')],
    [weapon.reserve != null ? 'Reserva suelta' : 'Cantidad de cargadores', weapon.reserve != null ? number(weapon.reserve) : ammoLabel(weapon, 'mags')],
    ['Munición total', ammoLabel(weapon, 'total')],
    ['Cadencia de fuego', rateLabel(weapon)],
  ]
})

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
      <p>{{ [weapon.source, weapon.sourceDetail, weapon.cost ? price(weapon.cost) : ''].filter(Boolean).join(' · ') }}</p>
      <WeaponCompareMenu :name="weapon.name" :selected="compared" :limit-reached="comparisonFull" @toggle="emit('toggleComparison', weapon)" />
      <WeaponImage :weapon="weapon" loading="eager" />
      <dl class="specs">
        <div v-for="[label, value] in stats" :key="label">
          <dt>{{ label }}</dt>
          <dd>{{ value }}</dd>
        </div>
      </dl>
      <p v-if="weapon.note" class="weapon-note">{{ weapon.note }}</p>

      <h3>Modificaciones</h3>
      <ModifierList v-for="[group, entries] in groups" :key="group" :label="groupLabels[group] ?? group" :entries="entries" />
      <p v-if="!groups.size">
        {{ weapon.modsChecked ? 'La ficha del arma no registra accesorios.' : 'Accesorios pendientes de verificación.' }}
      </p>

      <details v-if="weapon.patterns" class="mod-group">
        <summary>Patrones cosméticos de arma</summary>
        <ModifierList label="Acabados" :entries="patterns" />
      </details>
      <a :href="weapon.url" target="_blank" rel="noopener noreferrer">Ficha del arma en The Helldivers Wiki</a>
    </div>
  </dialog>
</template>
