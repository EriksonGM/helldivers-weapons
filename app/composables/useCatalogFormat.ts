import { locales } from '#shared/locales'
import { translateCatalogText } from '~/data/catalogTranslations'
import type { AmmoKey, Cost, Weapon } from '~/data/arsenal'

export function useCatalogFormat() {
  const { t, locale } = useI18n()
  const language = computed(() => locales.find(item => item.code === locale.value)?.language ?? 'es-ES')
  const formatter = computed(() => new Intl.NumberFormat(language.value))
  const collator = computed(() => new Intl.Collator(language.value, { numeric: true, sensitivity: 'base' }))
  const text = (value: string) => translateCatalogText(value, locale.value, language.value)
  const categoryLabel = (category: Weapon['category']) => t(`category.${category}`)

  function number(value: number | 'infinite' | null) {
    if (value == null) return '—'
    return value === 'infinite' ? '∞' : formatter.value.format(value)
  }

  function damageLabel(damage: Weapon['damage']) {
    if (damage == null || typeof damage === 'number') return number(damage)
    if (damage.detail) return text(damage.detail)
    const value = number(damage.value)
    return damage.perSecond ? t('format.perSecond', { value }) : value
  }

  function ammoLabel(weapon: Weapon, key: AmmoKey) {
    const value = number(weapon[key])
    if (value === '—' || value === '∞') return value
    if (key === 'cap' && weapon.method === 'heat-time') return t('format.seconds', { value })
    if (key === 'mags' && weapon.method.startsWith('heat')) return t('format.heatsinks', { value })
    if (key === 'mags' && weapon.method === 'clip') return t('format.clips', { value })
    if (key === 'total' && weapon.method === 'throw') return t('format.units', { value })
    if (key === 'total' && weapon.method === 'heat-finite') return t('format.shots', { value })
    return value
  }

  function rateLabel(weapon: Weapon) {
    if (!weapon.rate.length) return '—'
    const value = (weapon.rateApprox ? '≈' : '') + weapon.rate.map(number).join(' / ')
    return t(weapon.melee ? 'format.strikes' : 'format.rpm', { value })
  }

  function price(cost: Cost | null) {
    if (!cost) return '—'
    if (!cost.amount) return t('format.free')
    return t(`format.${cost.currency}`, { count: number(cost.amount) }, cost.amount)
  }

  return { t, text, categoryLabel, number, collator, damageLabel, ammoLabel, rateLabel, price }
}
