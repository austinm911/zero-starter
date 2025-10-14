import { env } from '@repo/env/server'
import { drizzle } from 'drizzle-orm/node-postgres'
import { Redacted } from 'effect'

export const db = drizzle(Redacted.value(env.DATABASE_URL))
