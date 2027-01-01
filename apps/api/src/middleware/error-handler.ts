import { HttpStatus } from '@trip-planner/shared/http-status'
import type { NextFunction, Request, Response } from 'express'
import { z } from 'zod'
import { DayOutsideTripError, TripItemNotFoundError } from '../services/trip-item.service'
import { TripNotFoundError, TripTooShortError } from '../services/trip.service'
import { RequestValidationError } from '../validation/parse-request'
import { SignInRequiredError } from './require-session'

const clientHttpErrorSchema = z.object({
  status: z.number().int().min(HttpStatus.BadRequest).lt(HttpStatus.InternalServerError),
})

export function handleError(
  error: unknown,
  _request: Request,
  response: Response,
  next: NextFunction,
): void {
  if (response.headersSent) {
    next(error)
    return
  }

  const status = resolveStatus(error)
  if (status === HttpStatus.InternalServerError) console.error(error)

  const isExposable = status !== HttpStatus.InternalServerError && error instanceof Error
  response.status(status).json({ message: isExposable ? error.message : 'Internal server error' })
}

function resolveStatus(error: unknown): number {
  if (error instanceof RequestValidationError) return HttpStatus.BadRequest
  if (error instanceof SignInRequiredError) return HttpStatus.Unauthorized
  if (error instanceof TripNotFoundError) return HttpStatus.NotFound
  if (error instanceof TripItemNotFoundError) return HttpStatus.NotFound
  if (error instanceof TripTooShortError) return HttpStatus.Conflict
  if (error instanceof DayOutsideTripError) return HttpStatus.Conflict

  const clientHttpError = clientHttpErrorSchema.safeParse(error)
  return clientHttpError.success ? clientHttpError.data.status : HttpStatus.InternalServerError
}
