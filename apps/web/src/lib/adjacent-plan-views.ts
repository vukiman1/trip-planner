import { PLAN_VIEW_OPTIONS } from '@/config/plan-views'
import type { PlanView } from '@/config/plan-views'

interface AdjacentPlanViews {
  readonly previous?: PlanView
  readonly next?: PlanView
}

export function getPlanViewIndex(view: PlanView): number {
  return PLAN_VIEW_OPTIONS.findIndex(({ value }) => value === view)
}

export function getAdjacentPlanViews(view: PlanView): AdjacentPlanViews {
  const index = getPlanViewIndex(view)
  return {
    previous: PLAN_VIEW_OPTIONS[index - 1]?.value,
    next: PLAN_VIEW_OPTIONS[index + 1]?.value,
  }
}
