import { TripCover } from '@trip-planner/shared/trip'
import mountainImage from '@/assets/covers/mountain.svg'
import pineImage from '@/assets/covers/pine.svg'
import riverImage from '@/assets/covers/river.svg'
import seaImage from '@/assets/covers/sea.svg'
import townImage from '@/assets/covers/town.svg'

interface TripCoverOption {
  readonly label: string
  readonly image: string
  readonly focusPosition: string
}

export const TRIP_COVERS: Readonly<Record<TripCover, TripCoverOption>> = {
  [TripCover.Sea]: { label: 'Biển', image: seaImage, focusPosition: '99% 50%' },
  [TripCover.Mountain]: { label: 'Núi', image: mountainImage, focusPosition: '52% 50%' },
  [TripCover.Town]: { label: 'Phố cổ', image: townImage, focusPosition: '48% 50%' },
  [TripCover.River]: { label: 'Sông nước', image: riverImage, focusPosition: '36% 50%' },
  [TripCover.Pine]: { label: 'Rừng thông', image: pineImage, focusPosition: '0% 50%' },
}
