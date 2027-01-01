import type { ReactElement } from 'react'
import { ChartLegend } from '@/components/trip-stats/ChartLegend'
import { Section } from '@/components/ui/Section'
import { getLargestAmount } from '@/lib/compare-spending'
import type { DayComparison } from '@/lib/compare-spending'
import { formatCompactAmount } from '@/lib/format-money'

const TALLEST_BAR_HEIGHT_REM = 8.5

interface DayChartProps {
  readonly comparisons: readonly DayComparison[]
}

export function DayChart({ comparisons }: DayChartProps): ReactElement {
  const largestAmount = getLargestAmount(comparisons)
  const getHeight = (amount: number): string =>
    `${(amount / largestAmount) * TALLEST_BAR_HEIGHT_REM}rem`

  return (
    <Section title="Theo ngày">
      <div className="glass-card rounded-3xl py-4">
        <div className="px-4">
          <ChartLegend />
        </div>
        <ol className="scrollbar-none mt-3.5 flex gap-2 overflow-x-auto px-4">
          {comparisons.map(({ dayNumber, plannedAmount, spentAmount }) => (
            <li key={dayNumber} className="flex min-w-22 flex-1 flex-col-reverse text-center">
              <p className="mt-2 text-[0.8125rem] font-semibold">Ngày {dayNumber}</p>
              <div className="flex h-42 items-end justify-center border-b border-ink/16 text-xs tabular-nums">
                <p className="flex w-11 flex-col items-center gap-1 font-semibold">
                  <span>
                    <span className="sr-only">Đã chi </span>
                    {formatCompactAmount(spentAmount)}
                  </span>
                  <span
                    style={{ height: getHeight(spentAmount) }}
                    className="w-6 rounded-t bg-brand"
                  />
                </p>
                <p className="flex w-11 flex-col items-center gap-1 text-ink-soft">
                  <span>
                    <span className="sr-only">Dự kiến </span>
                    {formatCompactAmount(plannedAmount)}
                  </span>
                  <span
                    style={{ height: getHeight(plannedAmount) }}
                    className="w-6 rounded-t bg-planned"
                  />
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
