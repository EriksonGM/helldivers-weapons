<script setup lang="ts">
import { weaponPath } from '#shared/utils/site'
import catalog from '~/data/catalogo.json'
import type { Weapon } from '~/data/arsenal'

definePageMeta({ key: route => route.path })
const route = useRoute()
const { t, text, categoryLabel, number } = useCatalogFormat()
const localePath = useLocalePath()
const weapon = (catalog.weapons as Weapon[]).find(item => item.id === route.params.id)
if (!weapon) throw createError({ statusCode: 404, statusMessage: 'Not Found', data: { weaponMissing: true }, fatal: true })
const { comparison, comparisonFull, isCompared, toggleComparison } = useWeaponComparison()

usePageSeo({
  path: weaponPath(weapon.id),
  title: () => t('seo.weaponTitle', { name: weapon.name }),
  description: () => t('seo.weaponDescription', { name: weapon.name, subtype: text(weapon.subtype).toLowerCase() }),
  type: 'ItemPage',
  image: `/armas/${weapon.id}.webp`,
  imageAlt: weapon.name,
  breadcrumbs: [
    { name: () => t('site.name'), path: '/' },
    { name: () => t('directory.label'), path: '/armas' },
    { name: () => weapon.name, path: weaponPath(weapon.id) },
  ],
})
</script>

<template>
  <main class="shell catalog-page">
    <div class="localized-navigation">
      <nav class="breadcrumbs" :aria-label="t('site.breadcrumbs')">
        <NuxtLink :to="localePath('/')">{{ t('site.name') }}</NuxtLink>
        <span aria-hidden="true">/</span>
        <NuxtLink :to="localePath('/armas')">{{ t('directory.label') }}</NuxtLink>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{{ weapon.name }}</span>
      </nav>
      <LanguageSwitcher />
    </div>
    <article class="dialog-inner profile">
      <p class="library-label">{{ categoryLabel(weapon.category) }} / {{ text(weapon.subtype) }}</p>
      <h1>{{ weapon.name }}</h1>
      <WeaponProfile :weapon="weapon" :patterns="catalog.patterns" standalone>
        <template #actions>
          <WeaponCompareMenu
            :name="weapon.name"
            :selected="isCompared(weapon.id)"
            :limit-reached="comparisonFull"
            @toggle="toggleComparison(weapon)"
          />
          <NuxtLink class="profile-permalink" :to="`${localePath('/')}#catalogo`">
            {{ t('compare.return') }} <span v-if="comparison.length">({{ t('compare.chosen', { count: number(comparison.length) }, comparison.length) }})</span>
          </NuxtLink>
        </template>
      </WeaponProfile>
    </article>
  </main>
</template>
