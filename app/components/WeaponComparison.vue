<script setup lang="ts">
import { ammoColumns, ammoLabel, categories, damageLabel, number, price, rateLabel, type Weapon } from '~/data/arsenal'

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
        <h2 id="comparison-title">Comparación de armas</h2>
        <form method="dialog"><button ref="closeButton" class="close" aria-label="Cerrar comparación">×</button></form>
      </div>
      <p v-if="weapons.length < 2" role="status">Selecciona al menos dos armas en el catálogo para compararlas.</p>
      <p v-else class="comparison-scroll-note">Desliza la tabla si no ves todas las armas.</p>
      <div v-if="weapons.length" class="comparison-scroll" role="region" aria-label="Estadísticas lado a lado" tabindex="0">
        <table class="comparison-table" :style="{ '--comparison-count': weapons.length }">
          <thead>
            <tr>
              <th scope="col">Estadística</th>
              <th v-for="weapon in weapons" :key="weapon.id" scope="col">
                <WeaponImage :weapon="weapon" loading="eager" />
                <span>{{ weapon.name }}</span>
                <button class="compare-button" type="button" :aria-label="`Quitar ${weapon.name} de la comparación`" @click="remove(weapon.id)">
                  Quitar
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Categoría</th>
              <td v-for="weapon in weapons" :key="weapon.id">{{ categories[weapon.category] }}<span class="sub">{{ weapon.subtype }}</span></td>
            </tr>
            <tr>
              <th scope="row">Daño base</th>
              <td v-for="weapon in weapons" :key="weapon.id">{{ damageLabel(weapon.damage) }}</td>
            </tr>
            <tr v-for="[key, label] in ammoColumns" :key="key">
              <th scope="row">{{ label }}</th>
              <td v-for="weapon in weapons" :key="weapon.id">{{ ammoLabel(weapon, key) }}</td>
            </tr>
            <tr v-if="weapons.some(weapon => weapon.reserve != null)">
              <th scope="row">Reserva suelta</th>
              <td v-for="weapon in weapons" :key="weapon.id">{{ number(weapon.reserve) }}</td>
            </tr>
            <tr>
              <th scope="row">Cadencia de fuego</th>
              <td v-for="weapon in weapons" :key="weapon.id">{{ rateLabel(weapon) }}</td>
            </tr>
            <tr>
              <th scope="row">Costo de compra</th>
              <td v-for="weapon in weapons" :key="weapon.id">{{ price(weapon.cost) }}</td>
            </tr>
            <tr>
              <th scope="row">Cómo obtener</th>
              <td v-for="weapon in weapons" :key="weapon.id">
                {{ weapon.source }}<span v-if="weapon.sourceDetail" class="sub">{{ weapon.sourceDetail }}</span>
              </td>
            </tr>
            <tr>
              <th scope="row">Accesorios registrados</th>
              <td v-for="weapon in weapons" :key="weapon.id">{{ weapon.modsChecked ? number(weapon.mods.length) : 'Por verificar' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </dialog>
</template>
