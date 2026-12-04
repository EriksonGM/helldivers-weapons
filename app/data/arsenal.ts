export const categories = ['primary', 'secondary', 'support', 'throwable', 'civilian'] as const

export const ammoColumns = ['cap', 'mags', 'total'] as const

export const columns = [
  'name', 'category', 'damage', ...ammoColumns, 'rate', 'cost', 'source',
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
  category: typeof categories[number]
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
export type SortKey = typeof columns[number]
export type AmmoKey = typeof ammoColumns[number]

export function normalize(value: string) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()
}

type SortLabels = { compare: Intl.Collator['compare']; category: (weapon: Weapon) => string; source: (weapon: Weapon) => string; currency: (currency: Currency) => string }

function sortValue(weapon: Weapon, key: Exclude<SortKey, 'cost'>, labels: SortLabels) {
  if (key === 'category') return labels.category(weapon)
  if (key === 'source') return labels.source(weapon)
  if (key === 'damage') return typeof weapon.damage === 'number' ? weapon.damage : weapon.damage?.value ?? null
  if (key === 'rate') return weapon.rate.length ? Math.max(...weapon.rate) : null
  return weapon[key] === 'infinite' ? Infinity : weapon[key]
}

export function compareWeapons(a: Weapon, b: Weapon, key: SortKey, direction: number, labels: SortLabels) {
  const byName = labels.compare(a.name, b.name)
  if (key === 'cost') {
    if (!a.cost || !b.cost) return a.cost ? -1 : b.cost ? 1 : byName
    const aCurrency = a.cost.amount ? labels.currency(a.cost.currency) : ''
    const bCurrency = b.cost.amount ? labels.currency(b.cost.currency) : ''
    return (labels.compare(aCurrency, bCurrency) || a.cost.amount - b.cost.amount) * direction || byName
  }
  const left = sortValue(a, key, labels)
  const right = sortValue(b, key, labels)
  if (left == null) return right == null ? byName : 1
  if (right == null) return -1
  if (key === 'damage') {
    const aPerSecond = typeof a.damage === 'object' && a.damage?.perSecond === true
    const bPerSecond = typeof b.damage === 'object' && b.damage?.perSecond === true
    if (aPerSecond !== bPerSecond) return aPerSecond ? 1 : -1
  }
  const comparison = typeof left === 'number' && typeof right === 'number'
    ? Number(left > right) - Number(left < right)
    : labels.compare(String(left), String(right))
  return comparison * direction || byName
}
