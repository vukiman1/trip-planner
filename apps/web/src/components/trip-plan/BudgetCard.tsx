import { WarningIcon } from '@phosphor-icons/react'
import type { TripCover } from '@trip-planner/shared/trip'
import clsx from 'clsx'
import type { ReactElement } from 'react'
import { TripCoverImage } from '@/components/trip/TripCoverImage'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { ICON_SIZES } from '@/config/icon-sizes'
import { BudgetStatus, getBudgetStatus } from '@/lib/budget-status'
import { formatVnd } from '@/lib/format-money'

interface BudgetCardProps {
  readonly cover: TripCover
  readonly budget: number | null
  readonly spentAmount: number
}

export function BudgetCard({ cover, budget, spentAmount }: BudgetCardProps): ReactElement {
  return (
    <section
      aria-label="Ngân sách"
      className="glass-card mt-3 flex items-center gap-3.5 rounded-[1.625rem] p-1.5 tabular-nums"
    >
      <TripCoverImage cover={cover} className="h-32 w-30.5 rounded-[1.25rem]" />
      <div className="min-w-0 flex-1 py-1 pr-2.5">
        {budget ? (
          <RemainingBudget budget={budget} spentAmount={spentAmount} />
        ) : (
          <>
            <p className="text-[0.8125rem] text-ink-soft">Đã chi</p>
            <p className="text-2xl leading-tight font-bold">{formatVnd(spentAmount)}</p>
            <p className="mt-2 text-[0.8125rem] text-ink-soft">Chưa đặt ngân sách</p>
          </>
        )}
      </div>
    </section>
  )
}

interface RemainingBudgetProps {
  readonly budget: number
  readonly spentAmount: number
}

function RemainingBudget({ budget, spentAmount }: RemainingBudgetProps): ReactElement {
  const status = getBudgetStatus(spentAmount, budget)
  const isExceeded = status === BudgetStatus.Exceeded

  return (
    <>
      <p className={clsx('text-[0.8125rem]', isExceeded ? 'font-semibold text-heat' : 'text-ink-soft')}>
        {isExceeded ? 'Vượt ngân sách' : 'Còn lại'}
      </p>
      <p className={clsx('mt-px mb-2 text-2xl leading-tight font-bold', isExceeded && 'text-heat')}>
        {formatVnd(Math.abs(budget - spentAmount))}
      </p>
      <ProgressBar ratio={spentAmount / budget} isWarning={status !== BudgetStatus.Comfortable} />
      <p className="mt-2 text-[0.8125rem] leading-snug text-ink-soft">
        Đã chi {formatVnd(spentAmount)}
        <br />
        trên {formatVnd(budget)}
      </p>
      {status === BudgetStatus.NearLimit && (
        <p className="mt-1.5 flex items-center gap-1 text-[0.8125rem] font-semibold text-heat">
          <WarningIcon aria-hidden size={ICON_SIZES.small} weight="bold" />
          Sắp chạm ngân sách
        </p>
      )}
    </>
  )
}
