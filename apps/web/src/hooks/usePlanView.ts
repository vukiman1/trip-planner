import { useSearchParams } from 'react-router-dom'
import { z } from 'zod'
import { PlanView } from '@/config/plan-views'

const VIEW_PARAM = 'view'

const planViewSchema = z.enum(PlanView).catch(PlanView.Timeline)

interface PlanViewState {
  readonly view: PlanView
  readonly showView: (view: PlanView) => void
}

export function usePlanView(): PlanViewState {
  const [searchParams, setSearchParams] = useSearchParams()

  return {
    view: planViewSchema.parse(searchParams.get(VIEW_PARAM)),
    showView: (view) =>
      setSearchParams({ [VIEW_PARAM]: view }, { replace: true, preventScrollReset: true }),
  }
}
