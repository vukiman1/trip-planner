import request from 'supertest'
import type { Response, Test } from 'supertest'
import { beforeEach, expect, it, vi } from 'vitest'
import { createTestApp, signIn } from '../test-support/create-test-app'
import { FakeIdentityProvider } from '../test-support/fake-identity-provider'
import { createTemporaryDirectory } from '../test-support/temporary-directory'

const SESSION_LIFETIME_MS = 180 * 24 * 60 * 60 * 1000
const FAILED_LOGIN_PATH = '/login?problem=sign-in-failed'

function readCookies(response: Response): string {
  return [response.headers['set-cookie'] ?? []].flat().join('; ')
}

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => undefined)
  return () => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  }
})

it('opens the trips after signing in with an allowed account', async () => {
  const client = request.agent(createTestApp())

  const signedIn = await signIn(client)

  expect(signedIn.headers.location).toBe('/')
  expect((await client.get('/api/trips')).status).toBe(200)
})

it('turns away an account that is not allowed', async () => {
  const identityProvider = new FakeIdentityProvider('stranger@example.com')
  const client = request.agent(createTestApp({ identityProvider }))

  const signedIn = await signIn(client)

  expect(signedIn.headers.location).toBe('/login?problem=email-not-allowed')
  expect((await client.get('/api/trips')).status).toBe(401)
})

it('refuses a sign-in that this browser did not start', async () => {
  const client = request.agent(createTestApp())
  await client.get('/api/session/google')

  const response = await client.get('/api/session/google/callback?code=code&state=forged')

  expect(response.headers.location).toBe(FAILED_LOGIN_PATH)
  expect((await client.get('/api/trips')).status).toBe(401)
})

it('returns to the login page when the person cancels at Google', async () => {
  const client = request.agent(createTestApp())
  await client.get('/api/session/google')

  const response = await client.get('/api/session/google/callback?error=access_denied')

  expect(response.headers.location).toBe(FAILED_LOGIN_PATH)
})

it('returns to the login page when Google rejects the code', async () => {
  const identityProvider = new FakeIdentityProvider('an@example.com')
  vi.spyOn(identityProvider, 'fetchVerifiedEmail').mockRejectedValue(new Error('invalid_grant'))

  const response = await signIn(request.agent(createTestApp({ identityProvider })))

  expect(response.headers.location).toBe(FAILED_LOGIN_PATH)
})

it('keeps the session cookie away from scripts and other sites', async () => {
  const signedIn = await signIn(request.agent(createTestApp()))

  expect(readCookies(signedIn)).toMatch(/trip-planner-session=.*HttpOnly; SameSite=Lax/)
})

it.each([
  ['http://localhost:3010', false],
  ['https://trips.example.com', true],
])('at %s limits cookies to HTTPS: %s', async (publicUrl, isLimited) => {
  const response = await request(createTestApp({ publicUrl })).get('/api/session/google')

  expect(readCookies(response).includes('Secure')).toBe(isLimited)
})

it.each(['', 'trip-planner-session=forged'])('refuses trips with the cookie "%s"', async (cookie) => {
  const response = await request(createTestApp()).get('/api/trips').set('Cookie', cookie)

  expect(response.status).toBe(401)
})

it('ends the session when signing out', async () => {
  const dataDirectory = createTemporaryDirectory()
  const client = request.agent(createTestApp({ dataDirectory }))
  const signedIn = await signIn(client)
  const cookie = readCookies(signedIn)

  const signedOut = await client.delete('/api/session')
  const replayed = await request(createTestApp({ dataDirectory }))
    .get('/api/trips')
    .set('Cookie', cookie)

  expect(signedOut.status).toBe(204)
  expect((await client.get('/api/trips')).status).toBe(401)
  expect(replayed.status).toBe(401)
})

it('ends the session of an account that is no longer allowed', async () => {
  const dataDirectory = createTemporaryDirectory()
  const signedIn = await signIn(request.agent(createTestApp({ dataDirectory })))
  const cookie = readCookies(signedIn)

  const response = await request(
    createTestApp({ dataDirectory, allowedEmails: ['linh@example.com'] }),
  )
    .get('/api/trips')
    .set('Cookie', cookie)

  expect(response.status).toBe(401)
})

it('asks to sign in again once the session has expired', async () => {
  const dataDirectory = createTemporaryDirectory()
  const signedIn = await signIn(request.agent(createTestApp({ dataDirectory })))
  const cookie = readCookies(signedIn)
  const readTrips = (): Test =>
    request(createTestApp({ dataDirectory })).get('/api/trips').set('Cookie', cookie)
  expect((await readTrips()).status).toBe(200)

  vi.useFakeTimers({ toFake: ['Date'], now: Date.now() + SESSION_LIFETIME_MS + 1 })

  expect((await readTrips()).status).toBe(401)
})
