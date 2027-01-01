import { fileURLToPath } from 'node:url'
import { z } from 'zod'

const DEFAULT_API_PORT = 3010
const DEFAULT_PUBLIC_URL = `http://localhost:${DEFAULT_API_PORT}`
const DEFAULT_DATA_DIRECTORY = fileURLToPath(new URL('../../data', import.meta.url))

const emailListSchema = z
  .string()
  .transform((list) => list.split(',').map((email) => email.trim().toLowerCase()))
  .pipe(z.array(z.email()).min(1))

const envSchema = z.object({
  API_PORT: z.coerce.number().int().min(1).max(65535).default(DEFAULT_API_PORT),
  DATA_DIR: z.string().min(1).default(DEFAULT_DATA_DIRECTORY),
  WEB_DIR: z.string().min(1).optional(),
  PUBLIC_URL: z.url({ protocol: /^https?$/ }).default(DEFAULT_PUBLIC_URL),
  GOOGLE_CLIENT_ID: z.string().min(1),
  GOOGLE_CLIENT_SECRET: z.string().min(1),
  ALLOWED_EMAILS: emailListSchema,
})

export type Env = z.infer<typeof envSchema>

export function readEnv(variables: NodeJS.ProcessEnv): Env {
  return envSchema.parse(variables)
}
