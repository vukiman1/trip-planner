import { tripDetailsSchema, tripSummarySchema } from '@trip-planner/shared/trip'
import { expect, it } from 'vitest'
import { createSignedInClient, createTestApp } from '../test-support/create-test-app'
import { ISLAND_TRIP, SEAFOOD_DINNER, UNKNOWN_ID } from '../test-support/sample-trip'
import { createTemporaryDirectory } from '../test-support/temporary-directory'

it('returns a created trip with nothing spent yet', async () => {
  const client = await createSignedInClient()

  const created = await client.post('/api/trips').send(ISLAND_TRIP)
  const listed = await client.get('/api/trips')

  expect(created.status).toBe(201)
  expect(tripSummarySchema.parse(created.body)).toMatchObject({ ...ISLAND_TRIP, spentAmount: 0 })
  expect(listed.body).toEqual([created.body])
})

it('keeps a trip that has no date and no budget yet', async () => {
  const client = await createSignedInClient()
  const idea = { ...ISLAND_TRIP, startDate: null, budget: null }

  const created = await client.post('/api/trips').send(idea)

  expect(created.body).toMatchObject(idea)
})

it('keeps trips after the API restarts', async () => {
  const dataDirectory = createTemporaryDirectory()
  const client = await createSignedInClient(createTestApp({ dataDirectory }))
  await client.post('/api/trips').send(ISLAND_TRIP)

  const restartedClient = await createSignedInClient(createTestApp({ dataDirectory }))
  const response = await restartedClient.get('/api/trips')

  expect(response.body).toHaveLength(1)
})

it.each([
  ['the actual amount of a paid item', { actualAmount: 820_000, isPaid: true }, 820_000],
  ['the planned amount of a paid item without an actual one', { actualAmount: null, isPaid: true }, 700_000],
  ['nothing for an unpaid item', { actualAmount: 820_000, isPaid: false }, 0],
])('counts %s as spent', async (_case, payment, spentAmount) => {
  const client = await createSignedInClient()
  const { body: trip } = await client.post('/api/trips').send(ISLAND_TRIP)
  await client.post(`/api/trips/${trip.id}/items`).send({ ...SEAFOOD_DINNER, ...payment })

  const response = await client.get('/api/trips')

  expect(response.body[0].spentAmount).toBe(spentAmount)
})

it('changes a trip', async () => {
  const client = await createSignedInClient()
  const { body: trip } = await client.post('/api/trips').send(ISLAND_TRIP)
  const changedTrip = { ...ISLAND_TRIP, name: 'Phú Quốc', dayCount: 5 }

  const updated = await client.put(`/api/trips/${trip.id}`).send(changedTrip)
  const fetched = await client.get(`/api/trips/${trip.id}`)

  expect(updated.status).toBe(200)
  expect(tripDetailsSchema.parse(fetched.body)).toEqual({ ...changedTrip, id: trip.id, items: [] })
})

it('refuses to shorten a trip below a day that has items', async () => {
  const client = await createSignedInClient()
  const { body: trip } = await client.post('/api/trips').send(ISLAND_TRIP)
  await client.post(`/api/trips/${trip.id}/items`).send({ ...SEAFOOD_DINNER, dayNumber: 3 })

  const response = await client.put(`/api/trips/${trip.id}`).send({ ...ISLAND_TRIP, dayCount: 2 })

  expect(response.status).toBe(409)
})

it('deletes a trip', async () => {
  const client = await createSignedInClient()
  const { body: trip } = await client.post('/api/trips').send(ISLAND_TRIP)
  await client.post(`/api/trips/${trip.id}/items`).send(SEAFOOD_DINNER)

  const deleted = await client.delete(`/api/trips/${trip.id}`)
  const listed = await client.get('/api/trips')

  expect(deleted.status).toBe(204)
  expect(listed.body).toEqual([])
})

it.each([
  ['a blank name', { name: '  ' }],
  ['an impossible date', { startDate: '2027-02-30' }],
  ['no days', { dayCount: 0 }],
  ['a zero budget', { budget: 0 }],
  ['an unknown cover', { cover: 'desert' }],
])('rejects a trip with %s', async (_case, change) => {
  const client = await createSignedInClient()

  const response = await client.post('/api/trips').send({ ...ISLAND_TRIP, ...change })

  expect(response.status).toBe(400)
})

it('reports a missing trip when reading, changing or deleting it', async () => {
  const client = await createSignedInClient()
  const path = `/api/trips/${UNKNOWN_ID}`

  expect((await client.get(path)).status).toBe(404)
  expect((await client.put(path).send(ISLAND_TRIP)).status).toBe(404)
  expect((await client.delete(path)).status).toBe(404)
})
