import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { z } from 'zod'
import { PlanView } from '@/config/plan-views'
import { getPlanViewIndex } from '@/lib/adjacent-plan-views'
import { NavigationDirection } from '@/lib/navigation-direction'

const VIEW_PARAM = 'view'

const planViewSchema = z.enum(PlanView).catch(PlanView.Timeline)

interface PlanViewState {
  readonly view: PlanView
  readonly direction?: NavigationDirection
  readonly showView: (view: PlanView) => void
}

export function usePlanView(): PlanViewState {
  const [searchParams, setSearchParams] = useSearchParams()
  const [direction, setDirection] = useState<NavigationDirection>()
  const view = planViewSchema.parse(searchParams.get(VIEW_PARAM))

  function showView(nextView: PlanView): void {
    if (nextView === view) return
    const isMovingBack = getPlanViewIndex(nextView) < getPlanViewIndex(view)
    setDirection(isMovingBack ? NavigationDirection.Back : NavigationDirection.Forward)
    setSearchParams({ [VIEW_PARAM]: nextView }, { replace: true, preventScrollReset: true })
  }

  return { view, direction, showView }
}
