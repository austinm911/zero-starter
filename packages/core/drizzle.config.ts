import { env } from '@repo/env/server'
import { defineConfig } from 'drizzle-kit'
import { Redacted } from 'effect'

console.log('🚀 ~ env.DATABASE_URL:', Redacted.value(env.DATABASE_URL))
export default defineConfig({
	schema: './src/db/schema/index.ts',
	out: './src/db/migrations',
	dialect: 'postgresql',
	strict: true,
	verbose: true,
	dbCredentials: {
		url: Redacted.value(env.DATABASE_URL),
	},
})
