<script setup lang="ts">
import { ammoLabel, damageLabel, number, price, rateLabel, type Modifier, type Weapon } from '~/data/arsenal'

const props = defineProps<{ weapon: Weapon; patterns: Modifier[]; standalone?: boolean }>()
const groupLabels: Record<string, string> = {"Optics":"Miras","Magazine":"Cargadores","Muzzle":"Boca del cañón","Underbarrel":"Accesorios bajo el cañón","Ammunition":"Munición","Stock":"Culata","other":"Otros"}
const groups = computed(() => {
  const result = new Map<string, Modifier[]>()
  for (const mod of props.weapon.mods) {
    const group = mod.group ?? 'other'
    if (!result.has(group)) result.set(group, [])
    result.get(group)?.push(mod)
  }
  return result
})
const stats = computed(() => {
  const { weapon } = props
  return [
    ['Daño base', damageLabel(weapon.damage)],
    [weapon.method === 'loose' ? 'Capacidad interna' : 'Munición por cargador', ammoLabel(weapon, 'cap')],
    [weapon.reserve != null ? 'Reserva suelta' : 'Cantidad de cargadores', weapon.reserve != null ? number(weapon.reserve) : ammoLabel(weapon, 'mags')],
    ['Munición total', ammoLabel(weapon, 'total')],
    ['Cadencia de fuego', rateLabel(weapon)],
  ]
})
</script>

<template>
  <p>{{ [weapon.source, weapon.sourceDetail, weapon.cost ? price(weapon.cost) : ''].filter(Boolean).join(' · ') }}</p>
  <slot name="actions" />
  <WeaponImage :weapon="weapon" loading="eager" :alt="standalone ? weapon.name : ''" />
  <dl class="specs">
    <div v-for="[label, value] in stats" :key="label">
      <dt>{{ label }}</dt>
      <dd>{{ value }}</dd>
    </div>
  </dl>
  <p v-if="weapon.note" class="weapon-note">{{ weapon.note }}</p>

  <component :is="standalone ? 'h2' : 'h3'">Modificaciones</component>
  <ModifierList
    v-for="[group, entries] in groups"
    :key="group"
    :label="groupLabels[group] ?? group"
    :entries="entries"
    :heading="standalone ? 'h3' : 'h4'"
  />
  <p v-if="!groups.size">
    {{ weapon.modsChecked ? 'La ficha del arma no registra accesorios.' : 'Accesorios pendientes de verificación.' }}
  </p>
  <details v-if="weapon.patterns" class="mod-group">
    <summary>Patrones cosméticos de arma</summary>
    <ModifierList label="Acabados" :entries="patterns" :heading="standalone ? 'h3' : 'h4'" />
  </details>
  <a :href="weapon.url" target="_blank" rel="noopener noreferrer">Ficha del arma en The Helldivers Wiki</a>
</template>
