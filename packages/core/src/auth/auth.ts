import { env as serverEnv } from '@repo/env/server'
import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { db } from '@/db'
import * as schema from '@/db/schema'

const baseURL =
	serverEnv.NODE_ENV === 'development'
		? `http://localhost:${serverEnv.PORT}`
		: undefined // TODO: replace with production URL

export const auth = betterAuth({
	baseURL: baseURL,
	database: drizzleAdapter(db, {
		provider: 'pg',
		schema,
	}),
	socialProviders: {},
	advanced: {
		crossSubDomainCookies: {
			enabled: true,
		},
	},
})
