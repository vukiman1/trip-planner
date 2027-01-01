import { useRef } from 'react'
import type { PointerEvent, RefObject } from 'react'
import {
  DragAxis,
  getDragAxis,
  getSwipeDirection,
  isInSystemGestureEdge,
  SwipeDirection,
} from '@/lib/swipe-gesture'

const BLOCKED_DRAG_RATIO = 0.2
const TOUCH_POINTER = 'touch'

interface SwipeActions {
  readonly onSwipeLeft?: () => void
  readonly onSwipeRight?: () => void
}

interface SwipeHandlers {
  readonly onPointerDown: (event: PointerEvent) => void
  readonly onPointerMove: (event: PointerEvent) => void
  readonly onPointerUp: (event: PointerEvent) => void
  readonly onPointerCancel: () => void
}

interface Drag {
  readonly pointerId: number
  readonly startX: number
  readonly startY: number
  readonly isHorizontal: boolean
}

export function useSwipe(
  panelRef: RefObject<HTMLElement | null>,
  { onSwipeLeft, onSwipeRight }: SwipeActions,
): SwipeHandlers {
  const dragRef = useRef<Drag | null>(null)

  function movePanel(distance: number): void {
    if (!panelRef.current) return
    const action = distance < 0 ? onSwipeLeft : onSwipeRight
    const offset = action ? distance : distance * BLOCKED_DRAG_RATIO
    panelRef.current.style.transition = 'none'
    panelRef.current.style.transform = `translateX(${offset}px)`
  }

  function endDrag(): void {
    dragRef.current = null
    panelRef.current?.style.removeProperty('transition')
    panelRef.current?.style.removeProperty('transform')
  }

  return {
    onPointerDown: ({ pointerType, isPrimary, pointerId, clientX, clientY }) => {
      if (!isPrimary) return endDrag()
      if (pointerType !== TOUCH_POINTER) return
      if (isInSystemGestureEdge(clientX, window.innerWidth)) return
      dragRef.current = { pointerId, startX: clientX, startY: clientY, isHorizontal: false }
    },
    onPointerMove: ({ pointerId, clientX, clientY }) => {
      const drag = dragRef.current
      if (drag?.pointerId !== pointerId) return

      const distanceX = clientX - drag.startX
      if (drag.isHorizontal) return movePanel(distanceX)

      const axis = getDragAxis(distanceX, clientY - drag.startY)
      if (axis === DragAxis.Vertical) dragRef.current = null
      if (axis === DragAxis.Horizontal) dragRef.current = { ...drag, isHorizontal: true }
    },
    onPointerUp: ({ pointerId, clientX }) => {
      const drag = dragRef.current
      if (drag?.pointerId !== pointerId) return

      endDrag()
      if (!drag.isHorizontal) return
      const direction = getSwipeDirection(clientX - drag.startX)
      if (direction === SwipeDirection.Left) onSwipeLeft?.()
      if (direction === SwipeDirection.Right) onSwipeRight?.()
    },
    onPointerCancel: endDrag,
  }
}
