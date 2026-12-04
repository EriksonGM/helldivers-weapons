<script setup lang="ts">
import { weaponPath } from '#shared/utils/site'
import catalog from '~/data/catalogo.json'
import { categories, type Weapon } from '~/data/arsenal'

const weapons = catalog.weapons as Weapon[]
const { t, collator, number, categoryLabel } = useCatalogFormat()
const localePath = useLocalePath()
const groups = computed(() => categories.map(id => ({
  id,
  weapons: weapons.filter(weapon => weapon.category === id).sort((a, b) => collator.value.compare(a.name, b.name)),
})))

usePageSeo({
  path: '/armas',
  title: () => t('seo.indexTitle'),
  description: () => t('seo.indexDescription', { count: number(weapons.length) }),
  type: 'CollectionPage',
  breadcrumbs: [{ name: () => t('site.name'), path: '/' }, { name: () => t('directory.label'), path: '/armas' }],
})
</script>

<template>
  <main class="shell catalog-page">
    <div class="localized-navigation">
      <nav class="breadcrumbs" :aria-label="t('site.breadcrumbs')">
        <NuxtLink :to="localePath('/')">{{ t('site.name') }}</NuxtLink>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{{ t('directory.label') }}</span>
      </nav>
      <LanguageSwitcher />
    </div>
    <h1>{{ t('directory.title') }}</h1>
    <i18n-t keypath="directory.intro" tag="p">
      <template #count>{{ number(weapons.length) }}</template>
      <template #compare><NuxtLink :to="`${localePath('/')}#catalogo`">{{ t('directory.compare') }}</NuxtLink></template>
    </i18n-t>
    <div class="weapon-directory">
      <section v-for="group in groups" :key="group.id" :aria-labelledby="`group-${group.id}`">
        <h2 :id="`group-${group.id}`">{{ categoryLabel(group.id) }} <small>{{ number(group.weapons.length) }}</small></h2>
        <ul>
          <li v-for="weapon in group.weapons" :key="weapon.id">
            <NuxtLink :to="localePath(weaponPath(weapon.id))" no-prefetch>{{ weapon.name }}</NuxtLink>
          </li>
        </ul>
      </section>
    </div>
  </main>
</template>
