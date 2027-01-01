import { TripCover } from '@trip-planner/shared/trip'
import { useId } from 'react'
import type { ReactElement } from 'react'
import { TripCoverImage } from '@/components/trip/TripCoverImage'
import { TRIP_COVERS } from '@/config/trip-covers'

interface CoverFieldProps {
  readonly value: TripCover
  readonly onChange: (cover: TripCover) => void
}

export function CoverField({ value, onChange }: CoverFieldProps): ReactElement {
  const name = useId()

  return (
    <fieldset className="min-w-0">
      <legend className="field-label">Ảnh bìa</legend>
      <div className="-mx-5 flex gap-2.5 overflow-x-auto px-5 py-1 scrollbar-none">
        {Object.values(TripCover).map((cover) => (
          <label
            key={cover}
            className="pressable-button relative shrink-0 cursor-pointer rounded-[0.875rem] ring-offset-2 has-checked:ring-2 has-checked:ring-brand has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-brand"
          >
            <input
              type="radio"
              name={name}
              aria-label={TRIP_COVERS[cover].label}
              checked={cover === value}
              onChange={() => onChange(cover)}
              className="sr-only"
            />
            <TripCoverImage cover={cover} className="size-13 rounded-[0.875rem]" />
          </label>
        ))}
      </div>
    </fieldset>
  )
}
