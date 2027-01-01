import type { HttpStatus } from '@trip-planner/shared/http-status'
import { ApiError } from '@/api/http-client'

export function hasApiStatus(error: unknown, status: HttpStatus): boolean {
  return error instanceof ApiError && error.status === status
}
