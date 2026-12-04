<script setup lang="ts">
import { siteName, weaponPath } from '#shared/utils/site'
import catalog from '~/data/catalogo.json'
import { categories, collator, type Weapon } from '~/data/arsenal'

const weapons = catalog.weapons as Weapon[]
const groups = Object.entries(categories).map(([id, label]) => ({
  label,
  id,
  weapons: weapons.filter(weapon => weapon.category === id).sort((a, b) => collator.compare(a.name, b.name)),
}))

usePageSeo({
  path: '/armas',
  title: 'Todas las armas de Helldivers 2 - Arsenal',
  description: `Índice de las ${weapons.length} armas de Helldivers 2 por categoría. Consulta las estadísticas, los accesorios y el desbloqueo de cada arma.`,
  type: 'CollectionPage',
  breadcrumbs: [{ name: siteName, path: '/' }, { name: 'Todas las armas', path: '/armas' }],
})
</script>

<template>
  <main class="shell catalog-page">
    <nav class="breadcrumbs" aria-label="Ruta de navegación">
      <NuxtLink to="/">Arsenal de Helldivers 2</NuxtLink>
      <span aria-hidden="true">/</span>
      <span aria-current="page">Todas las armas</span>
    </nav>
    <h1>Todas las armas de Helldivers 2</h1>
    <p>Consulta las {{ weapons.length }} fichas del catálogo. Para filtrar las armas o verlas lado a lado, vuelve al <NuxtLink to="/#catalogo">comparador de armas</NuxtLink>.</p>
    <div class="weapon-directory">
      <section v-for="group in groups" :key="group.id" :aria-labelledby="`group-${group.id}`">
        <h2 :id="`group-${group.id}`">{{ group.label }} <small>{{ group.weapons.length }}</small></h2>
        <ul>
          <li v-for="weapon in group.weapons" :key="weapon.id">
            <NuxtLink :to="weaponPath(weapon.id)" no-prefetch>{{ weapon.name }}</NuxtLink>
          </li>
        </ul>
      </section>
    </div>
  </main>
</template>
