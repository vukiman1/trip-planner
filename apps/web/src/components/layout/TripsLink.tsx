import { CaretLeftIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { Link } from 'react-router-dom'
import { ICON_SIZES } from '@/config/icon-sizes'
import { ROUTE_PATHS } from '@/config/route-paths'

export function TripsLink(): ReactElement {
  return (
    <Link
      to={ROUTE_PATHS.trips}
      className="-ml-1 inline-flex min-h-11 items-center gap-1 text-[0.9375rem] font-semibold text-brand"
    >
      <CaretLeftIcon aria-hidden size={ICON_SIZES.small} weight="bold" />
      Chuyến đi
    </Link>
  )
}
