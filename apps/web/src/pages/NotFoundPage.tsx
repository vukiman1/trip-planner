import { MapTrifoldIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { Link } from 'react-router-dom'
import { Page } from '@/components/layout/Page'
import { EmptyState } from '@/components/ui/EmptyState'
import { ROUTE_PATHS } from '@/config/route-paths'

export function NotFoundPage(): ReactElement {
  return (
    <Page title="Không tìm thấy">
      <EmptyState
        icon={MapTrifoldIcon}
        title="Trang này không còn nữa"
        description="Chuyến đi có thể đã bị xóa, hoặc đường dẫn không đúng."
        action={
          <Link to={ROUTE_PATHS.trips} className="button-primary">
            Về danh sách chuyến đi
          </Link>
        }
      />
    </Page>
  )
}
