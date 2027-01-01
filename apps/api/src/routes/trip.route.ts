import { HttpStatus } from '@trip-planner/shared/http-status'
import { newTripSchema } from '@trip-planner/shared/trip'
import type { TripDetails, TripSummary } from '@trip-planner/shared/trip'
import { Router } from 'express'
import type { Request, Response } from 'express'
import type { TripService } from '../services/trip.service'
import { parseRequest } from '../validation/parse-request'

type TripParams = Record<'tripId', string>

export function createTripRouter(tripService: TripService): Router {
  const router = Router()

  router.get('/', (_request: Request, response: Response<TripSummary[]>): void => {
    response.json(tripService.listTrips())
  })

  router.post('/', (request: Request, response: Response<TripSummary>): void => {
    const newTrip = parseRequest(newTripSchema, request.body)
    response.status(HttpStatus.Created).json(tripService.createTrip(newTrip))
  })

  router.get('/:tripId', (request: Request<TripParams>, response: Response<TripDetails>): void => {
    response.json(tripService.getTrip(request.params.tripId))
  })

  router.put('/:tripId', (request: Request<TripParams>, response: Response<TripSummary>): void => {
    const changedTrip = parseRequest(newTripSchema, request.body)
    response.json(tripService.updateTrip(request.params.tripId, changedTrip))
  })

  router.delete('/:tripId', (request: Request<TripParams>, response: Response): void => {
    tripService.deleteTrip(request.params.tripId)
    response.sendStatus(HttpStatus.NoContent)
  })

  return router
}
