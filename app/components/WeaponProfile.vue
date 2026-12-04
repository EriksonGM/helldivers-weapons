<script setup lang="ts">
import type { Modifier, Weapon } from '~/data/arsenal'

const props = defineProps<{ weapon: Weapon; patterns: Modifier[]; standalone?: boolean }>()
const { t, text, damageLabel, ammoLabel, number, price, rateLabel } = useCatalogFormat()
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
    ['damage', damageLabel(weapon.damage)],
    [weapon.method === 'loose' ? 'capacity' : 'cap', ammoLabel(weapon, 'cap')],
    [weapon.reserve != null ? 'reserve' : 'mags', weapon.reserve != null ? number(weapon.reserve) : ammoLabel(weapon, 'mags')],
    ['total', ammoLabel(weapon, 'total')],
    ['rate', rateLabel(weapon)],
  ]
})
</script>

<template>
  <p>{{ [text(weapon.source), text(weapon.sourceDetail), weapon.cost ? price(weapon.cost) : ''].filter(Boolean).join(' · ') }}</p>
  <slot name="actions" />
  <WeaponImage :weapon="weapon" loading="eager" :alt="standalone ? weapon.name : ''" />
  <dl class="specs">
    <div v-for="[label, value] in stats" :key="label">
      <dt>{{ t(`stat.${label}`) }}</dt>
      <dd>{{ value }}</dd>
    </div>
  </dl>
  <p v-if="weapon.note" class="weapon-note">{{ text(weapon.note) }}</p>

  <component :is="standalone ? 'h2' : 'h3'">{{ t('profile.modifications') }}</component>
  <ModifierList
    v-for="[group, entries] in groups"
    :key="group"
    :label="t(`group.${group}`)"
    :entries="entries"
    :heading="standalone ? 'h3' : 'h4'"
  />
  <p v-if="!groups.size">
    {{ t(weapon.modsChecked ? 'profile.noMods' : 'profile.pending') }}
  </p>
  <details v-if="weapon.patterns" class="mod-group">
    <summary>{{ t('profile.patterns') }}</summary>
    <ModifierList :label="t('profile.finishes')" :entries="patterns" :heading="standalone ? 'h3' : 'h4'" />
  </details>
  <a :href="weapon.url" target="_blank" rel="noopener noreferrer">{{ t('profile.wiki') }}</a>
</template>
