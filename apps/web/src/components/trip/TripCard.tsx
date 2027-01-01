import type { TripSummary } from '@trip-planner/shared/trip'
import type { ReactElement } from 'react'
import { generatePath, Link } from 'react-router-dom'
import { TripCoverImage } from '@/components/trip/TripCoverImage'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { ROUTE_PATHS } from '@/config/route-paths'
import { BudgetStatus, getBudgetStatus } from '@/lib/budget-status'
import { formatVnd } from '@/lib/format-money'
import { formatTripCountdown, formatTripSchedule } from '@/lib/format-trip-schedule'

interface TripCardProps {
  readonly trip: TripSummary
  readonly today: string
}

export function TripCard({ trip, today }: TripCardProps): ReactElement {
  const { id, name, cover, budget, spentAmount } = trip

  return (
    <Link
      to={generatePath(ROUTE_PATHS.trip, { tripId: id })}
      className="pressable glass-card block rounded-[1.625rem] p-1.5 tabular-nums"
    >
      <TripCoverImage cover={cover} className="h-44 w-full rounded-[1.25rem]" />
      <div className="px-2.5 pt-3 pb-2">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="min-w-0 text-lg leading-tight font-bold wrap-break-word">{name}</h3>
          <p className="shrink-0 text-sm font-semibold text-brand">{formatTripCountdown(trip, today)}</p>
        </div>
        <p className="mt-0.5 mb-3 text-[0.8125rem] text-ink-soft">{formatTripSchedule(trip)}</p>
        {budget && (
          <ProgressBar
            ratio={spentAmount / budget}
            isWarning={getBudgetStatus(spentAmount, budget) !== BudgetStatus.Comfortable}
          />
        )}
        <p className="mt-2 flex justify-between text-[0.8125rem] text-ink-soft">
          <span>Đã chi {formatVnd(spentAmount)}</span>
          {budget && <span>{formatVnd(budget)}</span>}
        </p>
      </div>
    </Link>
  )
}
