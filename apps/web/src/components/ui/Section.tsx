import type { ReactElement, ReactNode } from 'react'

interface SectionProps {
  readonly title: string
  readonly subtitle?: string
  readonly leading?: ReactNode
  readonly trailing?: ReactNode
  readonly children: ReactNode
}

export function Section({
  title,
  subtitle,
  leading,
  trailing,
  children,
}: SectionProps): ReactElement {
  return (
    <section className="mt-5.5">
      <div className="flex items-start gap-2.5">
        {leading}
        <div className="min-w-0 flex-1">
          <h2 className="text-lg leading-tight font-bold">{title}</h2>
          {subtitle && <p className="mt-px text-[0.8125rem] text-ink-soft">{subtitle}</p>}
        </div>
        {trailing}
      </div>
      <div className="mt-2.5 flex flex-col gap-2">{children}</div>
    </section>
  )
}
