import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Express } from 'express'
import request from 'supertest'
import { expect, it } from 'vitest'
import { createSignedInClient, createTestApp } from '../test-support/create-test-app'
import { createTemporaryDirectory } from '../test-support/temporary-directory'

const WEB_APP_HTML = '<title>Trip planner</title>'

function createAppWithWeb(): Express {
  const webDirectory = createTemporaryDirectory()
  mkdirSync(join(webDirectory, 'assets'))
  writeFileSync(join(webDirectory, 'index.html'), WEB_APP_HTML)
  writeFileSync(join(webDirectory, 'assets', 'index-abc123.js'), '')
  return createTestApp({ webDirectory })
}

it.each(['/', '/login'])('opens the web app at %s before signing in', async (path) => {
  const response = await request(createAppWithWeb()).get(path)

  expect(response.status).toBe(200)
  expect(response.text).toBe(WEB_APP_HTML)
})

it('lets browsers keep built assets for a year', async () => {
  const response = await request(createAppWithWeb()).get('/assets/index-abc123.js')

  expect(response.headers['cache-control']).toBe('public, max-age=31536000, immutable')
})

it('reports an asset of an older build as missing instead of sending the web app', async () => {
  const response = await request(createAppWithWeb()).get('/assets/index-old.js')

  expect(response.status).toBe(404)
})

it('answers an unknown API route with a JSON 404 instead of the web app', async () => {
  const client = await createSignedInClient(createAppWithWeb())

  const response = await client.get('/api/unknown')

  expect(response.status).toBe(404)
  expect(response.type).toBe('application/json')
})
