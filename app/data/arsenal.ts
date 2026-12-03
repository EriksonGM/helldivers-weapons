export const categories = {
  primary: 'Primarias',
  secondary: 'Secundarias',
  support: 'Apoyo',
  throwable: 'Arrojadizas',
  civilian: 'Civiles',
}

export const ammoColumns = [
  ['cap', 'Munición por cargador'], ['mags', 'Cantidad de cargadores'], ['total', 'Munición total'],
] as const

export const columns = [
  ['name', 'Nombre'], ['category', 'Categoría'], ['damage', 'Daño base'],
  ...ammoColumns, ['rate', 'Cadencia de fuego'],
  ['cost', 'Costo de compra'], ['source', 'Cómo obtener'],
] as const

type Currency = 'medals' | 'requisition' | 'super_credits'
export type Cost = { amount: number; currency: Currency }
type Damage = number | { value: number; detail?: string; perSecond?: true }
export type Modifier = {
  group?: string
  name: string
  level: number | null
  cost: number | null
  effect?: string
  url: string | null
}
export type Weapon = {
  id: string
  name: string
  category: keyof typeof categories
  subtype: string
  source: string
  sourceDetail: string
  damage: Damage | null
  cap: number | null
  mags: number | null
  total: number | 'infinite' | null
  rate: number[]
  rateApprox: boolean
  melee: boolean
  url: string
  cost: Cost | null
  method: string
  reserve: number | null
  note: string
  mods: Modifier[]
  modsChecked: boolean
  patterns: boolean
}
export type SortKey = typeof columns[number][0]
type AmmoKey = typeof ammoColumns[number][0]

const format = new Intl.NumberFormat('es-ES')
const currencies = {
  medals: ['medalla', 'medallas'],
  requisition: ['de requisición', 'de requisición'],
  super_credits: ['supercrédito', 'supercréditos'],
} as const

export const collator = new Intl.Collator('es', { numeric: true, sensitivity: 'base' })

export function number(value: number | 'infinite' | null) {
  if (value == null) return '—'
  return value === 'infinite' ? '∞' : format.format(value)
}

export function damageLabel(damage: Weapon['damage']) {
  if (damage == null || typeof damage === 'number') return number(damage)
  return damage.detail ?? (number(damage.value) + (damage.perSecond ? ' por s' : ''))
}

export function ammoLabel(weapon: Weapon, key: AmmoKey) {
  const value = number(weapon[key])
  if (value === '—' || value === '∞') return value
  if (key === 'cap' && weapon.method === 'heat-time') return value + ' s'
  if (key === 'mags' && weapon.method.startsWith('heat')) return value + ' disip.'
  if (key === 'mags' && weapon.method === 'clip') return value + ' peines'
  if (key === 'total' && weapon.method === 'throw') return value + ' ud.'
  if (key === 'total' && weapon.method === 'heat-finite') return value + ' disparos'
  return value
}

export function rateLabel(weapon: Weapon) {
  if (!weapon.rate.length) return '—'
  const rates = weapon.rate.map(number).join(' / ')
  return (weapon.rateApprox ? '≈' : '') + rates + (weapon.melee ? ' golpes/min' : ' rpm')
}

export function price(cost: Cost | null) {
  if (!cost) return '—'
  if (!cost.amount) return 'Gratis'
  return number(cost.amount) + ' ' + currencies[cost.currency][cost.amount === 1 ? 0 : 1]
}

export function normalize(value: string) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()
}

function sortValue(weapon: Weapon, key: Exclude<SortKey, 'cost'>) {
  if (key === 'category') return categories[weapon.category] + ' ' + weapon.subtype
  if (key === 'damage') return typeof weapon.damage === 'number' ? weapon.damage : weapon.damage?.value ?? null
  if (key === 'rate') return weapon.rate.length ? Math.max(...weapon.rate) : null
  return weapon[key] === 'infinite' ? Infinity : weapon[key]
}

export function compareWeapons(a: Weapon, b: Weapon, key: SortKey, direction: number) {
  const byName = collator.compare(a.name, b.name)
  if (key === 'cost') {
    if (!a.cost || !b.cost) return a.cost ? -1 : b.cost ? 1 : byName
    const aCurrency = a.cost.amount ? currencies[a.cost.currency][1] : ''
    const bCurrency = b.cost.amount ? currencies[b.cost.currency][1] : ''
    return (collator.compare(aCurrency, bCurrency) || a.cost.amount - b.cost.amount) * direction || byName
  }
  const left = sortValue(a, key)
  const right = sortValue(b, key)
  if (left == null) return right == null ? byName : 1
  if (right == null) return -1
  if (key === 'damage') {
    const aPerSecond = typeof a.damage === 'object' && a.damage?.perSecond === true
    const bPerSecond = typeof b.damage === 'object' && b.damage?.perSecond === true
    if (aPerSecond !== bPerSecond) return aPerSecond ? 1 : -1
  }
  const comparison = typeof left === 'number' && typeof right === 'number'
    ? Number(left > right) - Number(left < right)
    : collator.compare(String(left), String(right))
  return comparison * direction || byName
}
