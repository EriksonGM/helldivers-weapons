<script setup lang="ts">
import catalog from '~/data/catalogo.json'
import {
  ammoColumns, ammoLabel, categories, collator, columns, compareWeapons, damageLabel, normalize, number, price,
  rateLabel, type SortKey, type Weapon,
} from '~/data/arsenal'

const weapons = catalog.weapons as Weapon[]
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
const comparisonLimit = 3
const comparison = shallowRef<Weapon[]>([])
const comparisonFull = computed(() => comparison.value.length >= comparisonLimit)
const comparisonOpen = ref(false)
const compareTrigger = ref<HTMLButtonElement>()
const results = ref<HTMLElement>()
const sources = ref<HTMLDetailsElement>()
const tabs = [{ id: '', label: 'Todas', count: weapons.length },
  ...Object.entries(categories).map(([id, label]) => ({
    id: id as Weapon['category'], label, count: weapons.filter(weapon => weapon.category === id).length,
  })),
] as const

const categoryWeapons = computed(() => weapons.filter(weapon => !category.value || weapon.category === category.value))
const subtypes = computed(() => [...new Set(categoryWeapons.value.map(weapon => weapon.subtype))].sort(collator.compare))
const found = computed(() => {
  const term = normalize(query.value)
  return categoryWeapons.value.filter(weapon =>
    (!subtype.value || weapon.subtype === subtype.value)
    && (!modsOnly.value || weapon.mods.length)
    && (!term || normalize([weapon.name, weapon.subtype, weapon.source, weapon.sourceDetail].join(' ')).includes(term)),
  ).sort((a, b) => compareWeapons(a, b, sort.value, direction.value))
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

function isCompared(id: string) {
  return comparison.value.some(weapon => weapon.id === id)
}

function removeFromComparison(id: string) {
  comparison.value = comparison.value.filter(weapon => weapon.id !== id)
}

function toggleComparison(weapon: Weapon) {
  if (isCompared(weapon.id)) {
    removeFromComparison(weapon.id)
  } else if (!comparisonFull.value) {
    comparison.value = [...comparison.value, weapon]
  }
}

function clearComparison() {
  comparison.value = []
  compareTrigger.value?.focus()
}
</script>

<template>
  <a class="skip" href="#catalogo">Ir al catálogo</a>
  <header class="top">
    <div class="shell top-inner">
      <NuxtLink class="brand" to="/"><span class="mark" aria-hidden="true"><i /></span>HELLDIVERS<span class="brand-accent"> / 02</span></NuxtLink>
      <a class="top-link" href="#fuentes" @click="sources && (sources.open = true)">Fuentes y criterios</a>
    </div>
  </header>
  <main class="shell">
    <section class="hero" aria-labelledby="titulo">
      <div class="hero-copy">
        <p class="library-label">HELLDIVERS 2</p>
        <h1 id="titulo">Arsenal</h1>
        <p>Compara armas, consulta cómo desbloquearlas y encuentra los accesorios compatibles con cada una.</p>
      </div>
      <div class="radar" aria-hidden="true"><div class="radar-orbit"><span /><i /><b /></div></div>
      <div class="hero-meta"><span class="hero-count">{{ number(weapons.length) }}</span><span>armas registradas</span></div>
    </section>
    <section id="catalogo" aria-labelledby="cat-title">
      <div class="cat-title"><h2 id="cat-title">Catálogo de armas</h2><span>Datos base · {{ catalog.date }}</span></div>
      <div class="toolbar">
        <label class="search">
          <span class="glass" aria-hidden="true" /><span class="sr">Buscar armas</span>
          <input v-model="query" type="search" placeholder="Buscar por nombre o desbloqueo…" autocomplete="off">
        </label>
        <label class="select">
          <span class="sr">Subcategoría</span>
          <select v-model="subtype">
            <option value="">Todas las subcategorías</option>
            <option v-for="value in subtypes" :key="value" :value="value">{{ value }}</option>
          </select>
        </label>
        <label class="check"><input v-model="modsOnly" type="checkbox">Con accesorios</label>
      </div>
      <nav class="tabs" aria-label="Categorías de armas">
        <button v-for="tab in tabs" :key="tab.id" type="button" :aria-pressed="category === tab.id" @click="filterCategory(tab.id)">
          {{ tab.label }}<small>{{ number(tab.count) }}</small>
        </button>
      </nav>
      <div class="view-toolbar">
        <div class="view-toggle" role="group" aria-label="Vista de resultados">
          <button type="button" :aria-pressed="view === 'table'" @click="view = 'table'">Tabla</button>
          <button type="button" :aria-pressed="view === 'cards'" @click="view = 'cards'">Tarjetas</button>
        </div>
        <div v-if="view === 'cards'" class="card-sort">
          <label for="card-sort">Ordenar por</label>
          <select id="card-sort" :value="sort" @change="sortBy(($event.target as HTMLSelectElement).value as SortKey)">
            <option v-for="[key, label] in columns" :key="key" :value="key">{{ label }}</option>
          </select>
          <button type="button" @click="sortBy(sort)">{{ direction === 1 ? 'Ascendente' : 'Descendente' }}</button>
        </div>
      </div>
      <div class="compare-bar">
        <p role="status">
          <strong>{{ comparison.length }} de {{ comparisonLimit }} armas seleccionadas</strong>
          <span v-if="comparison.length < 2" class="sub">Elige al menos dos desde el menú «Comparar».</span>
        </p>
        <div class="compare-bar-actions">
          <button v-if="comparison.length" class="compare-button" type="button" @click="clearComparison">Limpiar selección</button>
          <button
            ref="compareTrigger"
            class="compare-button compare-primary"
            type="button"
            aria-haspopup="dialog"
            :aria-disabled="comparison.length < 2"
            @click="comparison.length >= 2 && (comparisonOpen = true)"
          >
            Ver comparación
          </button>
        </div>
      </div>
      <p v-if="view === 'table'" class="mobile-note">Desliza la tabla para ver todas las columnas.</p>
      <div v-if="view === 'table'" ref="results" class="table-scroll" role="region" aria-label="Tabla del catálogo" tabindex="0">
        <table>
          <caption class="sr">Estadísticas base del arsenal. Pulsa un encabezado para ordenar.</caption>
          <thead>
            <tr>
              <th v-for="[key, label] in columns" :key="key" scope="col" :aria-sort="sort === key ? (direction === 1 ? 'ascending' : 'descending') : undefined">
                <button type="button" @click="sortBy(key)">
                  {{ label }}<span aria-hidden="true">{{ sort !== key ? '↕' : direction === 1 ? '↑' : '↓' }}</span>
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
                <span v-if="weapon.mods.length" class="sub mod-tag">{{ weapon.mods.length }} {{ weapon.mods.length === 1 ? 'accesorio' : 'accesorios' }}</span>
                <WeaponCompareMenu :name="weapon.name" :selected="isCompared(weapon.id)" :limit-reached="comparisonFull" @toggle="toggleComparison(weapon)" />
              </td>
              <td><span class="badge">{{ categories[weapon.category] }}</span><span class="sub">{{ weapon.subtype }}</span></td>
              <td class="damage" :class="{ blank: weapon.damage == null }">{{ damageLabel(weapon.damage) }}</td>
              <td v-for="[key] in ammoColumns" :key="key"
                  :class="weapon[key] == null ? 'blank' : ['num', { total: key === 'total' }]">{{ ammoLabel(weapon, key) }}</td>
              <td :class="weapon.rate.length ? 'num' : 'blank'">{{ rateLabel(weapon) }}</td>
              <td :class="{ blank: !weapon.cost }">{{ price(weapon.cost) }}</td>
              <td>{{ weapon.source }}<span v-if="weapon.sourceDetail" class="sub">{{ weapon.sourceDetail }}</span></td>
            </tr>
            <tr v-if="!found.length"><td :colspan="columns.length" class="empty">No hay armas que coincidan con los filtros.</td></tr>
          </tbody>
        </table>
      </div>
      <ul v-else-if="visible.length" ref="results" class="weapon-grid" aria-label="Armas del catálogo">
        <li v-for="weapon in visible" :key="weapon.id" class="weapon-card">
          <WeaponImage :weapon="weapon" />
          <p class="card-category"><span class="badge">{{ categories[weapon.category] }}</span> {{ weapon.subtype }}</p>
          <h3><button class="weapon-btn" type="button" aria-haspopup="dialog" @click="selected = weapon">{{ weapon.name }}</button></h3>
          <p v-if="weapon.mods.length" class="sub mod-tag">{{ weapon.mods.length }} {{ weapon.mods.length === 1 ? 'accesorio' : 'accesorios' }}</p>
          <dl class="specs">
            <div>
              <dt>Daño base</dt>
              <dd>{{ damageLabel(weapon.damage) }}</dd>
            </div>
            <div>
              <dt>Cadencia de fuego</dt>
              <dd>{{ rateLabel(weapon) }}</dd>
            </div>
            <div v-for="[key, label] in ammoColumns" :key="key">
              <dt>{{ label }}</dt>
              <dd>{{ ammoLabel(weapon, key) }}</dd>
            </div>
            <div>
              <dt>Costo de compra</dt>
              <dd>{{ price(weapon.cost) }}</dd>
            </div>
          </dl>
          <p class="card-source">{{ weapon.source }}<span v-if="weapon.sourceDetail" class="sub">{{ weapon.sourceDetail }}</span></p>
          <WeaponCompareMenu :name="weapon.name" :selected="isCompared(weapon.id)" :limit-reached="comparisonFull" @toggle="toggleComparison(weapon)" />
        </li>
      </ul>
      <p v-else class="empty card-empty">No hay armas que coincidan con los filtros.</p>
      <div class="table-footer" :class="{ 'card-footer': view === 'cards' }">
        <output aria-live="polite">{{ found.length ? `${start + 1}–${Math.min(start + pageSize, found.length)} de ${found.length} armas` : '0 armas' }}</output>
        <div class="pagination">
          <button type="button" :disabled="page <= 1" @click="go(-1)">Anterior</button>
          <span>{{ page }} / {{ pages }}</span>
          <button type="button" :disabled="page >= pages" @click="go(1)">Siguiente</button>
        </div>
      </div>
    </section>
    <details id="fuentes" ref="sources" class="footnotes">
      <summary>Fuentes y criterios de cálculo</summary>
      <ul>
        <li>El catálogo incluye armas primarias, secundarias, de apoyo, arrojadizas y civiles.</li>
        <li>El daño base corresponde a la cifra estándar publicada por arma. Se muestran por separado los componentes y modos publicados. El orden usa el mayor valor puntual (impacto, explosión u otro componente), sin sumar componentes ni multiplicar fragmentos; las armas con solo daño por segundo se ordenan aparte, al final.</li>
        <li>Las cifras corresponden a la configuración base y a la capacidad máxima. El total incluye el cargador instalado. Con recarga individual se suma la capacidad interna a la reserva suelta. Los límites de arrojadizas se muestran en unidades.</li>
        <li>En armas de calor, la capacidad puede estar expresada en segundos por disipador o disparos antes del sobrecalentamiento. El símbolo ∞ indica que el arma puede seguir usándose al enfriarse. Las cadencias con varios modos se ordenan por la mayor publicada.</li>
        <li>El costo corresponde al arma. Los bonos de guerra prémium pueden tener un precio de acceso adicional. Los costos se ordenan por moneda y luego por importe. Un guion indica un campo sin dato o inaplicable.</li>
        <li>Datos comunitarios de <a href="https://helldivers.wiki.gg/wiki/Weapons">The Helldivers Wiki</a>, su <a href="https://helldivers.wiki.gg/wiki/Module:Weapon_Attach/data_weapons.json">tabla de compatibilidad de accesorios</a> y <a href="https://helldivers-api.dionatha.com.br/">Helldivers 2 Data API, de Dionatha Goulart</a>. Datos adaptados bajo <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>.</li>
        <li>Ilustraciones del juego de Arrowhead Game Studios, reproducidas con fines de identificación.</li>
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
