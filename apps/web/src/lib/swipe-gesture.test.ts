import { describe, expect, it } from 'vitest'
import {
  DragAxis,
  getDragAxis,
  getSwipeDirection,
  isInSystemGestureEdge,
  SwipeDirection,
} from './swipe-gesture'

describe('getDragAxis', () => {
  it.each([
    ['a finger that has barely moved', 6, 4, null],
    ['a mostly sideways drag', -30, 12, DragAxis.Horizontal],
    ['a mostly vertical drag', 12, 30, DragAxis.Vertical],
    ['an exactly diagonal drag', 20, 20, DragAxis.Vertical],
  ])('reads %s', (_case, distanceX, distanceY, axis) => {
    expect(getDragAxis(distanceX, distanceY)).toBe(axis)
  })
})

describe('getSwipeDirection', () => {
  it.each([
    ['a long drag to the left', -80, SwipeDirection.Left],
    ['a long drag to the right', 80, SwipeDirection.Right],
    ['a drag that is too short', -40, null],
  ])('reads %s', (_case, distanceX, direction) => {
    expect(getSwipeDirection(distanceX)).toBe(direction)
  })
})

describe('isInSystemGestureEdge', () => {
  it.each([
    ['the left edge', 5, true],
    ['the right edge', 385, true],
    ['the middle', 200, false],
  ])('checks %s', (_case, x, isInEdge) => {
    expect(isInSystemGestureEdge(x, 390)).toBe(isInEdge)
  })
})
