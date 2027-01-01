import type { TripCover } from '@trip-planner/shared/trip'
import clsx from 'clsx'
import type { ReactElement } from 'react'
import { TRIP_COVERS } from '@/config/trip-covers'

interface TripCoverImageProps {
  readonly cover: TripCover
  readonly className: string
}

export function TripCoverImage({ cover, className }: TripCoverImageProps): ReactElement {
  const { image, focusPosition } = TRIP_COVERS[cover]
  return (
    <img
      src={image}
      alt=""
      style={{ objectPosition: focusPosition }}
      className={clsx('block shrink-0 object-cover', className)}
    />
  )
}
