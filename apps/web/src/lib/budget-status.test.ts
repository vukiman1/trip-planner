import { expect, it } from 'vitest'
import { BudgetStatus, getBudgetStatus } from './budget-status'

it.each([
  [799, BudgetStatus.Comfortable],
  [800, BudgetStatus.NearLimit],
  [1000, BudgetStatus.NearLimit],
  [1001, BudgetStatus.Exceeded],
])('rates %i spent out of 1000', (spentAmount, status) => {
  expect(getBudgetStatus(spentAmount, 1000)).toBe(status)
})
