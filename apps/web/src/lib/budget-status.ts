const NEAR_LIMIT_RATIO = 0.8

export enum BudgetStatus {
  Comfortable = 'comfortable',
  NearLimit = 'near-limit',
  Exceeded = 'exceeded',
}

export function getBudgetStatus(spentAmount: number, budget: number): BudgetStatus {
  if (spentAmount > budget) return BudgetStatus.Exceeded
  return spentAmount / budget >= NEAR_LIMIT_RATIO
    ? BudgetStatus.NearLimit
    : BudgetStatus.Comfortable
}
