import type { ReactElement } from 'react'

export function ChartLegend(): ReactElement {
  return (
    <p className="flex gap-3.5 text-[0.8125rem] text-ink-soft">
      <span className="inline-flex items-center gap-1.5">
        <span className="size-2.5 rounded-[3px] bg-brand" />
        Đã chi
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="size-2.5 rounded-[3px] bg-planned" />
        Dự kiến
      </span>
    </p>
  )
}
