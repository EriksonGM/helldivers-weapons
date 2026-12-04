<script setup lang="ts">
import { siteName, weaponPath } from '#shared/utils/site'
import catalog from '~/data/catalogo.json'
import { categories, type Weapon } from '~/data/arsenal'

definePageMeta({ key: route => route.path })
const route = useRoute()
const weapon = (catalog.weapons as Weapon[]).find(item => item.id === route.params.id)
if (!weapon) throw createError({ statusCode: 404, statusMessage: 'Not Found', data: { weaponMissing: true }, fatal: true })
const { comparison, comparisonFull, isCompared, toggleComparison } = useWeaponComparison()

usePageSeo({
  path: weaponPath(weapon.id),
  title: `${weapon.name} en Helldivers 2 - Arsenal`,
  description: `Ficha de ${weapon.name}, ${weapon.subtype.toLowerCase()} de Helldivers 2: daño base, munición, cadencia, accesorios, costo y cómo desbloquearla.`,
  type: 'ItemPage',
  image: `/armas/${weapon.id}.webp`,
  imageAlt: weapon.name,
  breadcrumbs: [
    { name: siteName, path: '/' },
    { name: 'Todas las armas', path: '/armas' },
    { name: weapon.name, path: weaponPath(weapon.id) },
  ],
})
</script>

<template>
  <main class="shell catalog-page">
    <nav class="breadcrumbs" aria-label="Ruta de navegación">
      <NuxtLink to="/">Arsenal de Helldivers 2</NuxtLink>
      <span aria-hidden="true">/</span>
      <NuxtLink to="/armas">Todas las armas</NuxtLink>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{{ weapon.name }}</span>
    </nav>
    <article class="dialog-inner profile">
      <p class="library-label">{{ categories[weapon.category] }} / {{ weapon.subtype }}</p>
      <h1>{{ weapon.name }}</h1>
      <WeaponProfile :weapon="weapon" :patterns="catalog.patterns" standalone>
        <template #actions>
          <WeaponCompareMenu
            :name="weapon.name"
            :selected="isCompared(weapon.id)"
            :limit-reached="comparisonFull"
            @toggle="toggleComparison(weapon)"
          />
          <NuxtLink class="profile-permalink" to="/#catalogo">
            Volver al comparador <span v-if="comparison.length">({{ comparison.length }} seleccionadas)</span>
          </NuxtLink>
        </template>
      </WeaponProfile>
    </article>
  </main>
</template>
