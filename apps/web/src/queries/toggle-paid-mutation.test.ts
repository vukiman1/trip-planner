import { MutationObserver } from '@tanstack/react-query'
import type { QueryClient } from '@tanstack/react-query'
import { TripCover } from '@trip-planner/shared/trip'
import type { TripDetails } from '@trip-planner/shared/trip'
import { ItemCategory } from '@trip-planner/shared/trip-item'
import type { TripItem } from '@trip-planner/shared/trip-item'
import { afterEach, expect, it, vi } from 'vitest'
import { createQueryClient } from './create-query-client'
import { getTogglePaidMutation } from './toggle-paid-mutation'
import { getTripQuery } from './trip-queries'

const DINNER: TripItem = {
  id: '2c1f3c39-6d8f-4c8c-9a53-0a6f3a1f5d11',
  dayNumber: 1,
  time: '18:30',
  name: 'Ăn tối hải sản',
  category: ItemCategory.Food,
  plannedAmount: 700_000,
  actualAmount: null,
  isPaid: false,
  note: '',
}

const TRIP: TripDetails = {
  id: 'b9ded72f-cfe2-4120-a5ae-a4e38d5c7390',
  name: 'Cô Tô',
  startDate: '2027-06-11',
  dayCount: 3,
  budget: 8_000_000,
  cover: TripCover.Sea,
  items: [DINNER],
}

const { queryKey } = getTripQuery(TRIP.id)

function createClientWithTrip(): QueryClient {
  const queryClient = createQueryClient({ onSignInRequired: () => undefined })
  queryClient.setQueryData(queryKey, TRIP)
  return queryClient
}

function togglePaid(queryClient: QueryClient): Promise<void> {
  return new MutationObserver(queryClient, getTogglePaidMutation(queryClient, TRIP.id)).mutate(DINNER)
}

afterEach(() => {
  vi.unstubAllGlobals()
})

it('shows the item as paid before the server answers', async () => {
  let answer: (response: Response) => void = () => undefined
  vi.stubGlobal(
    'fetch',
    vi.fn(() => new Promise<Response>((resolve) => (answer = resolve))),
  )
  const queryClient = createClientWithTrip()

  const toggling = togglePaid(queryClient)

  await vi.waitFor(() =>
    expect(queryClient.getQueryData(queryKey)?.items[0]?.isPaid).toBe(true),
  )
  await vi.waitFor(() => expect(fetch).toHaveBeenCalled())
  answer(Response.json({ ...DINNER, isPaid: true }))
  await toggling
})

it('shows the item as unpaid again when saving fails', async () => {
  vi.stubGlobal('fetch', () => Promise.reject(new TypeError('Failed to fetch')))
  const queryClient = createClientWithTrip()

  await expect(togglePaid(queryClient)).rejects.toThrow()

  expect(queryClient.getQueryData(queryKey)).toEqual(TRIP)
})

it('keeps the trip off the device once the session has ended', async () => {
  vi.stubGlobal('fetch', async () => Response.json({ message: 'Sign in first' }, { status: 401 }))
  const queryClient = createClientWithTrip()

  await expect(togglePaid(queryClient)).rejects.toThrow()

  expect(queryClient.getQueryData(queryKey)).toBeUndefined()
})
