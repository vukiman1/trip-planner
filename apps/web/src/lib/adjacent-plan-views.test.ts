import { expect, it } from 'vitest'
import { PlanView } from '@/config/plan-views'
import { getAdjacentPlanViews } from './adjacent-plan-views'

it.each([
  ['the first view has nothing before it', PlanView.Timeline, undefined, PlanView.Spending],
  ['a middle view has both', PlanView.Spending, PlanView.Timeline, PlanView.Activities],
  ['the last view has nothing after it', PlanView.Activities, PlanView.Spending, undefined],
])('%s', (_case, view, previous, next) => {
  expect(getAdjacentPlanViews(view)).toEqual({ previous, next })
})
