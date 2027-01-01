import { ItemCategory } from '@trip-planner/shared/trip-item'
import clsx from 'clsx'
import { useId } from 'react'
import type { ReactElement } from 'react'
import { ChoiceChip } from '@/components/ui/ChoiceChip'
import { ICON_SIZES } from '@/config/icon-sizes'
import { ITEM_CATEGORIES } from '@/config/item-categories'

interface CategoryFieldProps {
  readonly value: ItemCategory
  readonly onChange: (category: ItemCategory) => void
}

export function CategoryField({ value, onChange }: CategoryFieldProps): ReactElement {
  const groupName = useId()

  return (
    <fieldset className="min-w-0">
      <legend className="field-label">Danh mục</legend>
      <div className="flex flex-wrap gap-2">
        {Object.values(ItemCategory).map((category) => {
          const { icon: Icon, label, colorClassName } = ITEM_CATEGORIES[category]
          const isSelected = category === value
          return (
            <ChoiceChip
              key={category}
              groupName={groupName}
              isSelected={isSelected}
              onSelect={() => onChange(category)}
              className="pr-3.5 pl-2.5"
            >
              <Icon
                aria-hidden
                size={ICON_SIZES.medium}
                className={clsx(!isSelected && colorClassName)}
              />
              {label}
            </ChoiceChip>
          )
        })}
      </div>
    </fieldset>
  )
}
