import { CalendarDotsIcon, ChartBarIcon } from '@phosphor-icons/react'
import type { Icon } from '@phosphor-icons/react'
import { ROUTE_PATHS } from '@/config/route-paths'

interface TripTab {
  readonly path: string
  readonly label: string
  readonly icon: Icon
}

export const TRIP_TABS: readonly TripTab[] = [
  { path: ROUTE_PATHS.trip, label: 'Kế hoạch', icon: CalendarDotsIcon },
  { path: ROUTE_PATHS.tripStats, label: 'Thống kê', icon: ChartBarIcon },
]
