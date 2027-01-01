import clsx from 'clsx'
import type { ReactElement } from 'react'
import { ChartLegend } from '@/components/trip-stats/ChartLegend'
import { Section } from '@/components/ui/Section'
import { ICON_SIZES } from '@/config/icon-sizes'
import { ITEM_CATEGORIES } from '@/config/item-categories'
import { getLargestAmount } from '@/lib/compare-spending'
import type { CategoryComparison } from '@/lib/compare-spending'
import { formatAmount, formatVnd } from '@/lib/format-money'

const FULL_PERCENT = 100

interface CategoryChartProps {
  readonly comparisons: readonly CategoryComparison[]
}

export function CategoryChart({ comparisons }: CategoryChartProps): ReactElement {
  const largestAmount = getLargestAmount(comparisons)

  return (
    <Section title="Theo danh mục">
      <div className="glass-card rounded-3xl p-4">
        <ChartLegend />
        <ul className="mt-4 flex flex-col gap-4">
          {comparisons.map((comparison) => (
            <CategoryRow
              key={comparison.category}
              comparison={comparison}
              largestAmount={largestAmount}
            />
          ))}
        </ul>
      </div>
    </Section>
  )
}

interface CategoryRowProps {
  readonly comparison: CategoryComparison
  readonly largestAmount: number
}

function CategoryRow({ comparison, largestAmount }: CategoryRowProps): ReactElement {
  const { category, plannedAmount, spentAmount } = comparison
  const { icon: Icon, label, colorClassName } = ITEM_CATEGORIES[category]
  const getWidth = (amount: number): string => `${(amount / largestAmount) * FULL_PERCENT}%`

  return (
    <li className="flex items-center gap-3">
      <Icon aria-hidden size={ICON_SIZES.large} className={clsx('shrink-0', colorClassName)} />
      <div className="min-w-0 flex-1">
        <p className="mb-1.5 flex flex-wrap justify-between gap-x-2 text-sm tabular-nums">
          <span className="font-semibold">{label}</span>
          <span className="text-ink-soft">
            <span className="sr-only">Đã chi </span>
            <span
              className={clsx(
                'font-semibold',
                spentAmount > plannedAmount ? 'text-heat' : 'text-ink',
              )}
            >
              {formatVnd(spentAmount)}
            </span>
            <span aria-hidden> / </span>
            <span className="sr-only">, dự kiến </span>
            {formatAmount(plannedAmount)}
          </span>
        </p>
        <span aria-hidden className="relative block h-2.5">
          <span
            style={{ width: getWidth(plannedAmount) }}
            className="absolute inset-y-0 left-0 rounded bg-planned"
          />
          <span
            style={{ width: getWidth(spentAmount) }}
            className="absolute inset-y-0 left-0 rounded bg-brand"
          />
        </span>
      </div>
    </li>
  )
}
