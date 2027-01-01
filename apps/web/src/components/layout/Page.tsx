import type { ReactElement, ReactNode } from 'react'

interface PageProps {
  readonly title: string
  readonly subtitle?: string
  readonly navigation?: ReactNode
  readonly action?: ReactNode
  readonly children: ReactNode
}

export function Page({ title, subtitle, navigation, action, children }: PageProps): ReactElement {
  return (
    <main className="flex flex-1 flex-col px-5 pt-6 pb-9">
      <header>
        {navigation && <div className="-mt-3.5 flex items-center justify-between">{navigation}</div>}
        <div className="flex min-h-11 items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-[1.625rem] leading-tight font-bold tracking-tight wrap-break-word">
              {title}
            </h1>
            {subtitle && <p className="mt-px text-sm text-ink-soft tabular-nums">{subtitle}</p>}
          </div>
          {action}
        </div>
      </header>
      {children}
    </main>
  )
}
