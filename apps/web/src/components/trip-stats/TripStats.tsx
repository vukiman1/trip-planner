import { ChartBarIcon } from '@phosphor-icons/react'
import type { TripDetails } from '@trip-planner/shared/trip'
import type { ReactElement } from 'react'
import { CategoryChart } from '@/components/trip-stats/CategoryChart'
import { DayChart } from '@/components/trip-stats/DayChart'
import { SpendingTotals } from '@/components/trip-stats/SpendingTotals'
import { EmptyState } from '@/components/ui/EmptyState'
import {
  compareSpending,
  compareSpendingByCategory,
  compareSpendingByDay,
  getLargestAmount,
} from '@/lib/compare-spending'

interface TripStatsProps {
  readonly trip: TripDetails
}

export function TripStats({ trip: { items, dayCount, budget } }: TripStatsProps): ReactElement {
  const totals = compareSpending(items)

  if (getLargestAmount([totals]) === 0) {
    return (
      <EmptyState
        icon={ChartBarIcon}
        title="Chưa có số liệu"
        description="Nhập số tiền cho các hoạt động để so sánh dự kiến với đã chi."
      />
    )
  }

  return (
    <>
      <SpendingTotals totals={totals} budget={budget} />
      <CategoryChart comparisons={compareSpendingByCategory(items)} />
      <DayChart comparisons={compareSpendingByDay(items, dayCount)} />
    </>
  )
}
