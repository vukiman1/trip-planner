import { WifiSlashIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { EmptyState } from '@/components/ui/EmptyState'

interface LoadErrorProps {
  readonly onRetry: () => void
}

export function LoadError({ onRetry }: LoadErrorProps): ReactElement {
  return (
    <EmptyState
      icon={WifiSlashIcon}
      title="Chưa tải được"
      description="Kiểm tra kết nối mạng rồi thử lại."
      action={
        <button type="button" onClick={onRetry} className="button-primary">
          Thử lại
        </button>
      }
    />
  )
}
