import type { NewTripItem } from '@trip-planner/shared/trip-item'
import { expect, it } from 'vitest'
import { createSignedInClient } from '../test-support/create-test-app'
import { ISLAND_TRIP, SEAFOOD_DINNER, UNKNOWN_ID } from '../test-support/sample-trip'

type SignedInClient = Awaited<ReturnType<typeof createSignedInClient>>

const FERRY: NewTripItem = { ...SEAFOOD_DINNER, name: 'Tàu cao tốc', time: '13:30' }

async function createTripPath(client: SignedInClient): Promise<string> {
  const { body: trip } = await client.post('/api/trips').send(ISLAND_TRIP)
  return `/api/trips/${trip.id}`
}

it('returns the items of a trip by day and time', async () => {
  const client = await createSignedInClient()
  const tripPath = await createTripPath(client)
  await client.post(`${tripPath}/items`).send({ ...FERRY, dayNumber: 2, name: 'Tàu về' })
  await client.post(`${tripPath}/items`).send(SEAFOOD_DINNER)
  await client.post(`${tripPath}/items`).send(FERRY)

  const { body: trip } = await client.get(tripPath)

  expect(trip.items.map(({ name }: NewTripItem) => name)).toEqual([
    FERRY.name,
    SEAFOOD_DINNER.name,
    'Tàu về',
  ])
})

it('changes an item', async () => {
  const client = await createSignedInClient()
  const tripPath = await createTripPath(client)
  const { body: item } = await client.post(`${tripPath}/items`).send(SEAFOOD_DINNER)

  const updated = await client.put(`${tripPath}/items/${item.id}`).send(FERRY)
  const { body: trip } = await client.get(tripPath)

  expect(updated.status).toBe(200)
  expect(trip.items).toEqual([{ ...FERRY, id: item.id }])
})

it('deletes an item', async () => {
  const client = await createSignedInClient()
  const tripPath = await createTripPath(client)
  const { body: item } = await client.post(`${tripPath}/items`).send(SEAFOOD_DINNER)

  const deleted = await client.delete(`${tripPath}/items/${item.id}`)
  const { body: trip } = await client.get(tripPath)

  expect(deleted.status).toBe(204)
  expect(trip.items).toEqual([])
})

it('refuses an item on a day after the trip ends', async () => {
  const client = await createSignedInClient()
  const tripPath = await createTripPath(client)
  const lateItem = { ...SEAFOOD_DINNER, dayNumber: ISLAND_TRIP.dayCount + 1 }
  const { body: item } = await client.post(`${tripPath}/items`).send(SEAFOOD_DINNER)

  expect((await client.post(`${tripPath}/items`).send(lateItem)).status).toBe(409)
  expect((await client.put(`${tripPath}/items/${item.id}`).send(lateItem)).status).toBe(409)
})

it('does not reach an item through another trip', async () => {
  const client = await createSignedInClient()
  const tripPath = await createTripPath(client)
  const otherTripPath = await createTripPath(client)
  const { body: item } = await client.post(`${tripPath}/items`).send(SEAFOOD_DINNER)

  expect((await client.put(`${otherTripPath}/items/${item.id}`).send(FERRY)).status).toBe(404)
  expect((await client.delete(`${otherTripPath}/items/${item.id}`)).status).toBe(404)
})

it('refuses an item for a trip that does not exist', async () => {
  const client = await createSignedInClient()

  const response = await client.post(`/api/trips/${UNKNOWN_ID}/items`).send(SEAFOOD_DINNER)

  expect(response.status).toBe(404)
})

it.each([
  ['a time that does not exist', { time: '25:00' }],
  ['a negative amount', { plannedAmount: -1 }],
])('rejects an item with %s', async (_case, change) => {
  const client = await createSignedInClient()
  const tripPath = await createTripPath(client)

  const response = await client.post(`${tripPath}/items`).send({ ...SEAFOOD_DINNER, ...change })

  expect(response.status).toBe(400)
})
