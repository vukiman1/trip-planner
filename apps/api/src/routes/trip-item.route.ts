import { HttpStatus } from '@trip-planner/shared/http-status'
import { newTripItemSchema } from '@trip-planner/shared/trip-item'
import type { TripItem } from '@trip-planner/shared/trip-item'
import { Router } from 'express'
import type { Request, Response } from 'express'
import type { TripItemService } from '../services/trip-item.service'
import { parseRequest } from '../validation/parse-request'

type TripParams = Record<'tripId', string>
type TripItemParams = Record<'tripId' | 'itemId', string>

export function createTripItemRouter(tripItemService: TripItemService): Router {
  const router = Router()

  router.post(
    '/:tripId/items',
    (request: Request<TripParams>, response: Response<TripItem>): void => {
      const newItem = parseRequest(newTripItemSchema, request.body)
      response
        .status(HttpStatus.Created)
        .json(tripItemService.createItem(request.params.tripId, newItem))
    },
  )

  router.put(
    '/:tripId/items/:itemId',
    (request: Request<TripItemParams>, response: Response<TripItem>): void => {
      const { tripId, itemId } = request.params
      const changedItem = parseRequest(newTripItemSchema, request.body)
      response.json(tripItemService.updateItem(tripId, itemId, changedItem))
    },
  )

  router.delete(
    '/:tripId/items/:itemId',
    (request: Request<TripItemParams>, response: Response): void => {
      tripItemService.deleteItem(request.params.tripId, request.params.itemId)
      response.sendStatus(HttpStatus.NoContent)
    },
  )

  return router
}
