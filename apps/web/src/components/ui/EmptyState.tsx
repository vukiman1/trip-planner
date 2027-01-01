import type { Icon } from '@phosphor-icons/react'
import type { ReactElement, ReactNode } from 'react'
import { ICON_SIZES } from '@/config/icon-sizes'

interface EmptyStateProps {
  readonly icon: Icon
  readonly title: string
  readonly description: string
  readonly action?: ReactNode
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps): ReactElement {
  return (
    <section className="flex flex-1 flex-col items-center justify-center py-10 text-center">
      <Icon aria-hidden size={ICON_SIZES.illustration} className="mb-3.5 text-brand" />
      <h2 className="text-lg font-bold">{title}</h2>
      <p className="mt-1 max-w-72 text-ink-soft">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </section>
  )
}
