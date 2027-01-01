import { API_PATHS } from '@trip-planner/shared/api-paths'
import { sendDelete } from '@/api/http-client'

export function closeSession(): Promise<void> {
  return sendDelete(API_PATHS.session)
}
