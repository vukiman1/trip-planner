import type { ReactElement } from 'react'
import type { SpendingComparison } from '@/lib/compare-spending'
import { formatVnd } from '@/lib/format-money'

const FULL_PERCENT = 100

interface SpendingTotalsProps {
  readonly totals: SpendingComparison
  readonly budget: number | null
}

export function SpendingTotals({ totals, budget }: SpendingTotalsProps): ReactElement {
  const { spentAmount, plannedAmount } = totals
  return (
    <div className="mt-3 flex gap-2.5">
      <TotalTile
        label="Đã chi"
        amount={spentAmount}
        detail={
          budget
            ? `${Math.round((spentAmount / budget) * FULL_PERCENT)}% ngân sách`
            : 'chưa đặt ngân sách'
        }
      />
      <TotalTile label="Dự kiến" amount={plannedAmount} detail="cả chuyến đi" />
    </div>
  )
}

interface TotalTileProps {
  readonly label: string
  readonly amount: number
  readonly detail: string
}

function TotalTile({ label, amount, detail }: TotalTileProps): ReactElement {
  return (
    <section className="glass-card min-w-0 flex-1 rounded-3xl px-3.5 py-3 tabular-nums">
      <h2 className="text-[0.8125rem] text-ink-soft">{label}</h2>
      <p className="mt-px text-[clamp(0.9375rem,4.7vw,1.1875rem)] leading-snug font-bold whitespace-nowrap">
        {formatVnd(amount)}
      </p>
      <p className="mt-0.5 text-[0.8125rem] text-ink-soft">{detail}</p>
    </section>
  )
}
