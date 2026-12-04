import type { Weapon } from '~/data/arsenal'

export function useWeaponComparison() {
  const comparisonLimit = 3
  const comparison = useState<Weapon[]>('weapon-comparison', () => [])
  const comparisonFull = computed(() => comparison.value.length >= comparisonLimit)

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

  return { comparisonLimit, comparison, comparisonFull, isCompared, removeFromComparison, toggleComparison }
}
