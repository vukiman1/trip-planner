import { useEffect, useId, useRef } from 'react'
import type { ReactElement } from 'react'
import { ChoiceChip } from '@/components/ui/ChoiceChip'

interface DayFieldProps {
  readonly dayCount: number
  readonly value: number
  readonly onChange: (dayNumber: number) => void
}

export function DayField({ dayCount, value, onChange }: DayFieldProps): ReactElement {
  const groupName = useId()
  const selectedChipRef = useRef<HTMLLabelElement>(null)

  useEffect(() => {
    selectedChipRef.current?.scrollIntoView({ inline: 'center', block: 'nearest' })
  }, [value])

  return (
    <fieldset className="min-w-0 flex-1">
      <legend className="field-label">Ngày</legend>
      <div className="-m-1 flex gap-2 overflow-x-auto p-1 scrollbar-none">
        {Array.from({ length: dayCount }, (_, index) => index + 1).map((dayNumber) => (
          <ChoiceChip
            key={dayNumber}
            ref={dayNumber === value ? selectedChipRef : undefined}
            groupName={groupName}
            accessibleLabel={`Ngày ${dayNumber}`}
            isSelected={dayNumber === value}
            onSelect={() => onChange(dayNumber)}
            className="min-w-11.5 px-2 text-base tabular-nums"
          >
            {dayNumber}
          </ChoiceChip>
        ))}
      </div>
    </fieldset>
  )
}
