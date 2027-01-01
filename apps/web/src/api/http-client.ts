import type { z } from 'zod'

const REQUEST_TIMEOUT_MS = 15_000

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

type JsonMethod = 'POST' | 'PUT'

async function send(path: string, init?: RequestInit): Promise<Response> {
  const response = await fetch(path, { ...init, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) })
  if (!response.ok) {
    throw new ApiError(
      response.status,
      `${init?.method ?? 'GET'} ${path} failed with ${response.status}: ${await response.text()}`,
    )
  }
  return response
}

export async function getJson<Schema extends z.ZodType>(
  path: string,
  schema: Schema,
): Promise<z.output<Schema>> {
  const response = await send(path)
  return schema.parse(await response.json())
}

export function sendJson(method: JsonMethod, path: string, body: unknown): Promise<Response> {
  return send(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

export async function sendDelete(path: string): Promise<void> {
  await send(path, { method: 'DELETE' })
}
