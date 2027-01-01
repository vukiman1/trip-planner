const DRAG_START_DISTANCE_PX = 10
const SWIPE_DISTANCE_PX = 60
const SYSTEM_GESTURE_EDGE_PX = 24

export enum DragAxis {
  Horizontal = 'horizontal',
  Vertical = 'vertical',
}

export enum SwipeDirection {
  Left = 'left',
  Right = 'right',
}

export function getDragAxis(distanceX: number, distanceY: number): DragAxis | null {
  const width = Math.abs(distanceX)
  const height = Math.abs(distanceY)
  if (Math.max(width, height) < DRAG_START_DISTANCE_PX) return null
  return width > height ? DragAxis.Horizontal : DragAxis.Vertical
}

export function getSwipeDirection(distanceX: number): SwipeDirection | null {
  if (Math.abs(distanceX) < SWIPE_DISTANCE_PX) return null
  return distanceX < 0 ? SwipeDirection.Left : SwipeDirection.Right
}

export function isInSystemGestureEdge(x: number, screenWidth: number): boolean {
  return x < SYSTEM_GESTURE_EDGE_PX || x > screenWidth - SYSTEM_GESTURE_EDGE_PX
}
