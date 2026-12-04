<script setup lang="ts">
import catalog from '~/data/catalogo.json'
import {
  ammoColumns, categories, columns, compareWeapons, normalize, type SortKey, type Weapon,
} from '~/data/arsenal'

const weapons = catalog.weapons as Weapon[]
const { t, text, categoryLabel, collator, ammoLabel, damageLabel, number, price, rateLabel } = useCatalogFormat()
const localePath = useLocalePath()
usePageSeo({
  path: '/',
  title: () => t('seo.homeTitle'),
  description: () => t('seo.homeDescription', { count: number(weapons.length) }),
})
const category = ref<Weapon['category'] | ''>('')
const subtype = ref('')
const query = ref('')
const modsOnly = ref(false)
const sort = ref<SortKey>('name')
const direction = ref(1)
const page = ref(1)
const pageSize = 15
const view = ref<'table' | 'cards'>('table')
const selected = shallowRef<Weapon | null>(null)
const { comparisonLimit, comparison, comparisonFull, isCompared, removeFromComparison, toggleComparison } = useWeaponComparison()
const comparisonOpen = ref(false)
const compareTrigger = ref<HTMLButtonElement>()
const results = ref<HTMLElement>()
const sources = ref<HTMLDetailsElement>()
const tabs = [{ id: '', count: weapons.length },
  ...categories.map(id => ({
    id, count: weapons.filter(weapon => weapon.category === id).length,
  })),
] as const

const categoryWeapons = computed(() => weapons.filter(weapon => !category.value || weapon.category === category.value))
const subtypes = computed(() => [...new Set(categoryWeapons.value.map(weapon => weapon.subtype))]
  .sort((a, b) => collator.value.compare(text(a), text(b))))
const found = computed(() => {
  const term = normalize(query.value)
  const sortLabels = {
    compare: collator.value.compare,
    category: (weapon: Weapon) => `${categoryLabel(weapon.category)} ${text(weapon.subtype)}`,
    source: (weapon: Weapon) => text(weapon.source),
    currency: (currency: NonNullable<Weapon['cost']>['currency']) => price({ currency, amount: 2 }),
  }
  return categoryWeapons.value.filter(weapon =>
    (!subtype.value || weapon.subtype === subtype.value)
    && (!modsOnly.value || weapon.mods.length)
    && (!term || normalize([weapon.name, text(weapon.subtype), text(weapon.source), text(weapon.sourceDetail)].join(' ')).includes(term)),
  ).sort((a, b) => compareWeapons(a, b, sort.value, direction.value, sortLabels))
})
const pages = computed(() => Math.max(1, Math.ceil(found.value.length / pageSize)))
const start = computed(() => (page.value - 1) * pageSize)
const visible = computed(() => found.value.slice(start.value, start.value + pageSize))

watch([query, subtype, modsOnly], () => { page.value = 1 })

function filterCategory(id: typeof category.value) {
  if (category.value === id) return
  category.value = id
  subtype.value = ''
  page.value = 1
}

function sortBy(key: SortKey) {
  direction.value = sort.value === key ? -direction.value : 1
  sort.value = key
  page.value = 1
}

function go(delta: number) {
  page.value += delta
  results.value?.scrollIntoView({ block: 'start' })
}

function clearComparison() {
  comparison.value = []
  compareTrigger.value?.focus()
}
</script>

<template>
  <a class="skip" href="#catalogo">{{ t('catalog.skip') }}</a>
  <header class="top">
    <div class="shell top-inner">
      <NuxtLink class="brand" :to="localePath('/')"><span class="mark" aria-hidden="true"><i /></span>HELLDIVERS<span class="brand-accent"> / 02</span></NuxtLink>
      <div class="header-actions">
        <a class="top-link" href="#fuentes" @click="sources && (sources.open = true)">{{ t('sources.title') }}</a>
        <LanguageSwitcher />
      </div>
    </div>
  </header>
  <main class="shell">
    <section class="hero" aria-labelledby="titulo">
      <div class="hero-copy">
        <p class="library-label">{{ t('site.community') }}</p>
        <h1 id="titulo">{{ t('site.heroTitle') }} <span>{{ t('site.heroSubtitle') }}</span></h1>
        <p>{{ t('site.intro') }}</p>
      </div>
      <div class="radar" aria-hidden="true"><div class="radar-orbit"><span /><i /><b /></div></div>
      <div class="hero-meta"><span class="hero-count">{{ number(weapons.length) }}</span><span>{{ t('catalog.recorded') }}</span></div>
    </section>
    <section id="catalogo" aria-labelledby="cat-title">
      <div class="cat-title"><h2 id="cat-title">{{ t('catalog.title') }}</h2><span>{{ t('catalog.date', { date: text(catalog.date) }) }}</span></div>
      <p class="catalog-index-link"><NuxtLink :to="localePath('/armas')">{{ t('catalog.indexLink') }}</NuxtLink></p>
      <div class="toolbar">
        <label class="search">
          <span class="glass" aria-hidden="true" /><span class="sr">{{ t('catalog.search') }}</span>
          <input v-model="query" type="search" :placeholder="t('catalog.placeholder')" autocomplete="off">
        </label>
        <label class="select">
          <span class="sr">{{ t('catalog.subtype') }}</span>
          <select v-model="subtype">
            <option value="">{{ t('catalog.allSubtypes') }}</option>
            <option v-for="value in subtypes" :key="value" :value="value">{{ text(value) }}</option>
          </select>
        </label>
        <label class="check"><input v-model="modsOnly" type="checkbox">{{ t('catalog.withMods') }}</label>
      </div>
      <nav class="tabs" :aria-label="t('catalog.categories')">
        <button v-for="tab in tabs" :key="tab.id" type="button" :aria-pressed="category === tab.id" @click="filterCategory(tab.id)">
          {{ tab.id ? categoryLabel(tab.id) : t('category.all') }}<small>{{ number(tab.count) }}</small>
        </button>
      </nav>
      <div class="view-toolbar">
        <div class="view-toggle" role="group" :aria-label="t('catalog.view')">
          <button type="button" :aria-pressed="view === 'table'" @click="view = 'table'">{{ t('catalog.table') }}</button>
          <button type="button" :aria-pressed="view === 'cards'" @click="view = 'cards'">{{ t('catalog.cards') }}</button>
        </div>
        <div v-if="view === 'cards'" class="card-sort">
          <label for="card-sort">{{ t('catalog.sortBy') }}</label>
          <select id="card-sort" :value="sort" @change="sortBy(($event.target as HTMLSelectElement).value as SortKey)">
            <option v-for="key in columns" :key="key" :value="key">{{ t(`stat.${key}`) }}</option>
          </select>
          <button type="button" @click="sortBy(sort)">{{ t(direction === 1 ? 'catalog.ascending' : 'catalog.descending') }}</button>
        </div>
      </div>
      <div class="compare-bar">
        <p role="status">
          <strong>{{ t('compare.counter', { count: number(comparison.length), limit: number(comparisonLimit) }) }}</strong>
          <span v-if="comparison.length < 2" class="sub">{{ t('compare.hint') }}</span>
        </p>
        <div class="compare-bar-actions">
          <button v-if="comparison.length" class="compare-button" type="button" @click="clearComparison">{{ t('compare.clear') }}</button>
          <button
            ref="compareTrigger"
            class="compare-button compare-primary"
            type="button"
            aria-haspopup="dialog"
            :aria-disabled="comparison.length < 2"
            @click="comparison.length >= 2 && (comparisonOpen = true)"
          >
            {{ t('compare.open') }}
          </button>
        </div>
      </div>
      <p v-if="view === 'table'" class="mobile-note">{{ t('catalog.scroll') }}</p>
      <div v-if="view === 'table'" ref="results" class="table-scroll" role="region" :aria-label="t('catalog.region')" tabindex="0">
        <table>
          <caption class="sr">{{ t('catalog.caption') }}</caption>
          <thead>
            <tr>
              <th v-for="key in columns" :key="key" scope="col" :aria-sort="sort === key ? (direction === 1 ? 'ascending' : 'descending') : undefined">
                <button type="button" @click="sortBy(key)">
                  {{ t(`stat.${key}`) }}<span aria-hidden="true">{{ sort !== key ? '↕' : direction === 1 ? '↑' : '↓' }}</span>
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="weapon in visible" :key="weapon.id">
              <td>
                <button class="weapon-btn weapon-cell" type="button" aria-haspopup="dialog" @click="selected = weapon">
                  <WeaponImage :weapon="weapon" thumbnail />
                  {{ weapon.name }}
                </button>
                <span v-if="weapon.mods.length" class="sub mod-tag">{{ t('catalog.modCount', { count: number(weapon.mods.length) }, weapon.mods.length) }}</span>
                <WeaponCompareMenu :name="weapon.name" :selected="isCompared(weapon.id)" :limit-reached="comparisonFull" @toggle="toggleComparison(weapon)" />
              </td>
              <td><span class="badge">{{ categoryLabel(weapon.category) }}</span><span class="sub">{{ text(weapon.subtype) }}</span></td>
              <td class="damage" :class="{ blank: weapon.damage == null }">{{ damageLabel(weapon.damage) }}</td>
              <td v-for="key in ammoColumns" :key="key"
                  :class="weapon[key] == null ? 'blank' : ['num', { total: key === 'total' }]">{{ ammoLabel(weapon, key) }}</td>
              <td :class="weapon.rate.length ? 'num' : 'blank'">{{ rateLabel(weapon) }}</td>
              <td :class="{ blank: !weapon.cost }">{{ price(weapon.cost) }}</td>
              <td>{{ text(weapon.source) }}<span v-if="weapon.sourceDetail" class="sub">{{ text(weapon.sourceDetail) }}</span></td>
            </tr>
            <tr v-if="!found.length"><td :colspan="columns.length" class="empty">{{ t('catalog.empty') }}</td></tr>
          </tbody>
        </table>
      </div>
      <ul v-else-if="visible.length" ref="results" class="weapon-grid" :aria-label="t('catalog.list')">
        <li v-for="weapon in visible" :key="weapon.id" class="weapon-card">
          <WeaponImage :weapon="weapon" />
          <p class="card-category"><span class="badge">{{ categoryLabel(weapon.category) }}</span> {{ text(weapon.subtype) }}</p>
          <h3><button class="weapon-btn" type="button" aria-haspopup="dialog" @click="selected = weapon">{{ weapon.name }}</button></h3>
          <p v-if="weapon.mods.length" class="sub mod-tag">{{ t('catalog.modCount', { count: number(weapon.mods.length) }, weapon.mods.length) }}</p>
          <dl class="specs">
            <div>
              <dt>{{ t('stat.damage') }}</dt>
              <dd>{{ damageLabel(weapon.damage) }}</dd>
            </div>
            <div>
              <dt>{{ t('stat.rate') }}</dt>
              <dd>{{ rateLabel(weapon) }}</dd>
            </div>
            <div v-for="key in ammoColumns" :key="key">
              <dt>{{ t(`stat.${key}`) }}</dt>
              <dd>{{ ammoLabel(weapon, key) }}</dd>
            </div>
            <div>
              <dt>{{ t('stat.cost') }}</dt>
              <dd>{{ price(weapon.cost) }}</dd>
            </div>
          </dl>
          <p class="card-source">{{ text(weapon.source) }}<span v-if="weapon.sourceDetail" class="sub">{{ text(weapon.sourceDetail) }}</span></p>
          <WeaponCompareMenu :name="weapon.name" :selected="isCompared(weapon.id)" :limit-reached="comparisonFull" @toggle="toggleComparison(weapon)" />
        </li>
      </ul>
      <p v-else class="empty card-empty">{{ t('catalog.empty') }}</p>
      <div class="table-footer" :class="{ 'card-footer': view === 'cards' }">
        <output aria-live="polite">{{ found.length ? t('catalog.results', { start: number(start + 1), end: number(Math.min(start + pageSize, found.length)), total: number(found.length) }) : t('catalog.none') }}</output>
        <div class="pagination">
          <button type="button" :disabled="page <= 1" @click="go(-1)">{{ t('catalog.previous') }}</button>
          <span>{{ number(page) }} / {{ number(pages) }}</span>
          <button type="button" :disabled="page >= pages" @click="go(1)">{{ t('catalog.next') }}</button>
        </div>
      </div>
    </section>
    <details id="fuentes" ref="sources" class="footnotes">
      <summary>{{ t('sources.title') }}</summary>
      <ul>
        <li v-for="key in ['categories', 'damage', 'ammo', 'heat', 'cost']" :key="key">{{ t(`sources.${key}`) }}</li>
        <i18n-t keypath="sources.credits" tag="li">
          <template #wiki><a href="https://helldivers.wiki.gg/wiki/Weapons">The Helldivers Wiki</a></template>
          <template #attachments><a href="https://helldivers.wiki.gg/wiki/Module:Weapon_Attach/data_weapons.json">{{ t('sources.attachments') }}</a></template>
          <template #api><a href="https://helldivers-api.dionatha.com.br/">{{ t('sources.api') }}</a></template>
          <template #license><a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a></template>
        </i18n-t>
        <li>{{ t('sources.art') }}</li>
      </ul>
    </details>
  </main>
  <WeaponDetail
    :weapon="selected"
    :patterns="catalog.patterns"
    :compared="selected !== null && isCompared(selected.id)"
    :comparison-full="comparisonFull"
    @close="selected = null"
    @toggle-comparison="toggleComparison"
  />
  <WeaponComparison
    :weapons="comparison"
    :open="comparisonOpen"
    @close="comparisonOpen = false"
    @remove="removeFromComparison"
  />
</template>
