import type { Express } from 'express'
import request from 'supertest'
import type { Response } from 'supertest'
import { createApp } from '../app'
import { FakeIdentityProvider } from './fake-identity-provider'
import { createTemporaryDirectory } from './temporary-directory'

export const ALLOWED_EMAIL = 'an@example.com'

type TestAppOptions = Partial<Parameters<typeof createApp>[0]>
type TestClient = ReturnType<typeof request.agent>

export function createTestApp(options: TestAppOptions = {}): Express {
  return createApp({
    dataDirectory: options.dataDirectory ?? createTemporaryDirectory(),
    webDirectory: options.webDirectory,
    publicUrl: options.publicUrl ?? 'http://localhost:3010',
    allowedEmails: options.allowedEmails ?? [ALLOWED_EMAIL],
    identityProvider: options.identityProvider ?? new FakeIdentityProvider(ALLOWED_EMAIL),
  })
}

export async function signIn(client: TestClient): Promise<Response> {
  const started = await client.get('/api/session/google')
  const state = new URL(started.headers.location ?? '').searchParams.get('state')
  return client.get('/api/session/google/callback').query({ code: 'code', state })
}

export async function createSignedInClient(app: Express = createTestApp()): Promise<TestClient> {
  const client = request.agent(app)
  await signIn(client)
  return client
}
