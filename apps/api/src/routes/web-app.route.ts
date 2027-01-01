import { join } from 'node:path'
import express, { Router } from 'express'
import type { Request, Response } from 'express'

const WEB_APP_ENTRY_FILE = 'index.html'
const HASHED_ASSETS_DIRECTORY = 'assets'

export function createWebAppRouter(webDirectory: string): Router {
  const router = Router()

  router.use(
    `/${HASHED_ASSETS_DIRECTORY}`,
    express.static(join(webDirectory, HASHED_ASSETS_DIRECTORY), {
      immutable: true,
      maxAge: '1y',
      fallthrough: false,
    }),
  )
  router.use(express.static(webDirectory))
  router.get('/{*path}', (_request: Request, response: Response): void => {
    response.sendFile(WEB_APP_ENTRY_FILE, { root: webDirectory })
  })

  return router
}
