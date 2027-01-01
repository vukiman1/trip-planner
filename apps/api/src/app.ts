import { join } from 'node:path'
import { API_PATHS } from '@trip-planner/shared/api-paths'
import cookieParser from 'cookie-parser'
import express from 'express'
import type { Express } from 'express'
import { getCookieOptions } from './config/cookies'
import { openDatabase } from './database/connection'
import type { IdentityProvider } from './identity/identity-provider'
import { handleError } from './middleware/error-handler'
import { requireSession } from './middleware/require-session'
import { rejectUnknownApiRoute } from './middleware/unknown-api-route'
import { SessionRepository } from './repositories/session.repository'
import { TripItemRepository } from './repositories/trip-item.repository'
import { TripRepository } from './repositories/trip.repository'
import { healthRouter } from './routes/health.route'
import { createSessionRouter } from './routes/session.route'
import { createTripItemRouter } from './routes/trip-item.route'
import { createTripRouter } from './routes/trip.route'
import { createWebAppRouter } from './routes/web-app.route'
import { SessionService } from './services/session.service'
import { TripItemService } from './services/trip-item.service'
import { TripService } from './services/trip.service'

const DATABASE_FILE_NAME = 'trip-planner.db'

interface AppOptions {
  readonly dataDirectory: string
  readonly webDirectory?: string
  readonly publicUrl: string
  readonly allowedEmails: readonly string[]
  readonly identityProvider: IdentityProvider
}

export function createApp({
  dataDirectory,
  webDirectory,
  publicUrl,
  allowedEmails,
  identityProvider,
}: AppOptions): Express {
  const database = openDatabase(join(dataDirectory, DATABASE_FILE_NAME))
  const sessionService = new SessionService(new SessionRepository(database), allowedEmails)
  const tripService = new TripService(new TripRepository(database))
  const tripItemService = new TripItemService(new TripItemRepository(database), tripService)

  const app = express()

  app.use(express.json())
  app.use(cookieParser())
  app.use(API_PATHS.health, healthRouter)
  app.use(
    API_PATHS.session,
    createSessionRouter({
      sessionService,
      identityProvider,
      cookieOptions: getCookieOptions(publicUrl),
    }),
  )
  app.use(API_PATHS.root, requireSession(sessionService))
  app.use(API_PATHS.trips, createTripRouter(tripService), createTripItemRouter(tripItemService))
  app.use(API_PATHS.root, rejectUnknownApiRoute)
  if (webDirectory) app.use(createWebAppRouter(webDirectory))
  app.use(handleError)

  return app
}
