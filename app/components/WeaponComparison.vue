<script setup lang="ts">
import { ammoColumns, type Weapon } from '~/data/arsenal'

const { t, text, categoryLabel, ammoLabel, damageLabel, number, price, rateLabel } = useCatalogFormat()
const props = defineProps<{ weapons: readonly Weapon[]; open: boolean }>()
const emit = defineEmits<{ close: []; remove: [id: string] }>()
const dialog = ref<HTMLDialogElement>()
const closeButton = ref<HTMLButtonElement>()

watch(() => props.open, (open) => {
  if (open) dialog.value?.showModal()
}, { flush: 'post' })

function remove(id: string) {
  emit('remove', id)
  closeButton.value?.focus()
}
</script>

<template>
  <dialog ref="dialog" class="comparison-dialog" aria-labelledby="comparison-title" @click.self="dialog?.close()" @close="emit('close')">
    <div v-if="open" class="dialog-inner">
      <div class="dialog-top">
        <h2 id="comparison-title">{{ t('compare.title') }}</h2>
        <form method="dialog"><button ref="closeButton" class="close" :aria-label="t('compare.close')">×</button></form>
      </div>
      <p v-if="weapons.length < 2" role="status">{{ t('compare.minimum') }}</p>
      <p v-else class="comparison-scroll-note">{{ t('compare.scroll') }}</p>
      <div v-if="weapons.length" class="comparison-scroll" role="region" :aria-label="t('compare.region')" tabindex="0">
        <table class="comparison-table" :style="{ '--comparison-count': weapons.length }">
          <thead>
            <tr>
              <th scope="col">{{ t('stat.statistic') }}</th>
              <th v-for="weapon in weapons" :key="weapon.id" scope="col">
                <WeaponImage :weapon="weapon" loading="eager" />
                <span>{{ weapon.name }}</span>
                <button class="compare-button" type="button" :aria-label="t('compare.removeWeapon', { name: weapon.name })" @click="remove(weapon.id)">
                  {{ t('compare.removeShort') }}
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{{ t('stat.category') }}</th>
              <td v-for="weapon in weapons" :key="weapon.id">{{ categoryLabel(weapon.category) }}<span class="sub">{{ text(weapon.subtype) }}</span></td>
            </tr>
            <tr>
              <th scope="row">{{ t('stat.damage') }}</th>
              <td v-for="weapon in weapons" :key="weapon.id">{{ damageLabel(weapon.damage) }}</td>
            </tr>
            <tr v-for="key in ammoColumns" :key="key">
              <th scope="row">{{ t(`stat.${key}`) }}</th>
              <td v-for="weapon in weapons" :key="weapon.id">{{ ammoLabel(weapon, key) }}</td>
            </tr>
            <tr v-if="weapons.some(weapon => weapon.reserve != null)">
              <th scope="row">{{ t('stat.reserve') }}</th>
              <td v-for="weapon in weapons" :key="weapon.id">{{ number(weapon.reserve) }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('stat.rate') }}</th>
              <td v-for="weapon in weapons" :key="weapon.id">{{ rateLabel(weapon) }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('stat.cost') }}</th>
              <td v-for="weapon in weapons" :key="weapon.id">{{ price(weapon.cost) }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('stat.source') }}</th>
              <td v-for="weapon in weapons" :key="weapon.id">
                {{ text(weapon.source) }}<span v-if="weapon.sourceDetail" class="sub">{{ text(weapon.sourceDetail) }}</span>
              </td>
            </tr>
            <tr>
              <th scope="row">{{ t('stat.mods') }}</th>
              <td v-for="weapon in weapons" :key="weapon.id">{{ weapon.modsChecked ? number(weapon.mods.length) : t('compare.pending') }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </dialog>
</template>
