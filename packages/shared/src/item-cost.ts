import type { TripItem } from './trip-item'

type ItemPayment = Pick<TripItem, 'plannedAmount' | 'actualAmount' | 'isPaid'>

export function getItemCost({ plannedAmount, actualAmount }: ItemPayment): number {
  return actualAmount ?? plannedAmount
}

export function calculateTotalCost(items: readonly ItemPayment[]): number {
  return items.reduce((total, item) => total + getItemCost(item), 0)
}

export function calculateSpentAmount(items: readonly ItemPayment[]): number {
  return calculateTotalCost(items.filter(({ isPaid }) => isPaid))
}
