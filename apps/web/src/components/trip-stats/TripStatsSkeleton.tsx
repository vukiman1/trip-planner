import type { ReactElement } from 'react'
import { Skeleton } from '@/components/ui/Skeleton'

export function TripStatsSkeleton(): ReactElement {
  return (
    <>
      <p role="status" className="sr-only">
        Đang tải...
      </p>
      <div className="mt-3 flex gap-2.5">
        <Skeleton className="h-24 flex-1 rounded-3xl" />
        <Skeleton className="h-24 flex-1 rounded-3xl" />
      </div>
      <Skeleton className="mt-6 h-5 w-32 rounded-full" />
      <Skeleton className="mt-3 h-60 rounded-3xl" />
    </>
  )
}
