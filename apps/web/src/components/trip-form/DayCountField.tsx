import { MinusIcon, PlusIcon } from '@phosphor-icons/react'
import { MAX_DAY_COUNT } from '@trip-planner/shared/trip'
import type { ReactElement } from 'react'
import { ICON_SIZES } from '@/config/icon-sizes'
import { formatTripLength } from '@/lib/format-trip-schedule'

const STEP_BUTTON_CLASS_NAME =
  'pressable-button flex size-11 items-center justify-center disabled:opacity-30'

interface DayCountFieldProps {
  readonly value: number
  readonly onChange: (dayCount: number) => void
}

export function DayCountField({ value, onChange }: DayCountFieldProps): ReactElement {
  return (
    <div role="group" aria-label="Dự kiến đi mấy ngày">
      <span aria-hidden className="field-label">
        Dự kiến đi mấy ngày
      </span>
      <div className="glass-card flex h-11.5 items-center justify-between rounded-2xl">
        <button
          type="button"
          aria-label="Bớt một ngày"
          disabled={value <= 1}
          onClick={() => onChange(value - 1)}
          className={STEP_BUTTON_CLASS_NAME}
        >
          <MinusIcon aria-hidden size={ICON_SIZES.small} weight="bold" />
        </button>
        <span role="status" className="font-semibold tabular-nums">
          {formatTripLength(value)}
        </span>
        <button
          type="button"
          aria-label="Thêm một ngày"
          disabled={value >= MAX_DAY_COUNT}
          onClick={() => onChange(value + 1)}
          className={STEP_BUTTON_CLASS_NAME}
        >
          <PlusIcon aria-hidden size={ICON_SIZES.small} weight="bold" />
        </button>
      </div>
      <p className="mt-2 text-[0.8125rem] text-ink-soft">
        Chuyến này nằm ở mục Dự định cho tới khi chốt ngày.
      </p>
    </div>
  )
}
