import type { ReactElement } from 'react'
import { Skeleton } from '@/components/ui/Skeleton'

export function TripListSkeleton(): ReactElement {
  return (
    <>
      <p role="status" className="sr-only">
        Đang tải...
      </p>
      <Skeleton className="mt-6 h-5 w-24 rounded-full" />
      <Skeleton className="mt-3 h-72 rounded-[1.625rem]" />
      <Skeleton className="mt-6 h-5 w-24 rounded-full" />
      <Skeleton className="mt-3 h-36 rounded-3xl" />
    </>
  )
}
