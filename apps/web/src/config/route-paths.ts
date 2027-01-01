import { LOGIN_PATH } from '@trip-planner/shared/login-page'

export const ROUTE_PATHS = {
  trips: '/',
  login: LOGIN_PATH,
  trip: '/trips/:tripId',
  tripStats: '/trips/:tripId/stats',
} as const
