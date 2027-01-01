import {
  BedIcon,
  BusIcon,
  ForkKnifeIcon,
  ShoppingBagIcon,
  TagIcon,
  TicketIcon,
} from '@phosphor-icons/react'
import type { Icon } from '@phosphor-icons/react'
import { ItemCategory } from '@trip-planner/shared/trip-item'

interface ItemCategoryOption {
  readonly label: string
  readonly icon: Icon
  readonly colorClassName: string
}

export const ITEM_CATEGORIES: Readonly<Record<ItemCategory, ItemCategoryOption>> = {
  [ItemCategory.Accommodation]: { label: 'Lưu trú', icon: BedIcon, colorClassName: 'text-accommodation' },
  [ItemCategory.Food]: { label: 'Ăn uống', icon: ForkKnifeIcon, colorClassName: 'text-food' },
  [ItemCategory.Transport]: { label: 'Di chuyển', icon: BusIcon, colorClassName: 'text-transport' },
  [ItemCategory.Entertainment]: { label: 'Giải trí', icon: TicketIcon, colorClassName: 'text-entertainment' },
  [ItemCategory.Shopping]: { label: 'Mua sắm', icon: ShoppingBagIcon, colorClassName: 'text-shopping' },
  [ItemCategory.Other]: { label: 'Khác', icon: TagIcon, colorClassName: 'text-other' },
}
