import { env as cloudflareEnv } from 'cloudflare:workers'
import { auth } from '@repo/core/auth/auth.ts'
import { createServerMutators } from '@repo/core/zero/mutators-server.ts'
import { schema } from '@repo/core/zero/schema.gen.ts'
import { PushProcessor } from '@rocicorp/zero/pg'
import { zeroPostgresJS } from '@rocicorp/zero/server/adapters/postgresjs'
import { createFileRoute } from '@tanstack/react-router'
import { json } from '@tanstack/react-start'
import postgres from 'postgres'
import type { web } from '@/alchemy'

const env = cloudflareEnv as typeof web.Env

const processor = new PushProcessor(
	zeroPostgresJS(schema, postgres(env.DATABASE_URL)),
)

export const Route = createFileRoute('/api/mutate')({
	server: {
		handlers: {
			POST: async ({ request }) => {
				const session = await auth.api.getSession(request)
				const userID = session?.user.id
				console.log('!!!mutate-userID', userID)

				if (!session) {
					return json({ error: 'Unauthorized' }, { status: 401 })
				}

				try {
					const result = await processor.process(
						createServerMutators({ authData: { userId: userID ?? '' } }),
						request,
					)
					return json(result)
				} catch (_errrr) {
					return json({ error: 'Invalid token' }, { status: 401 })
				}
			},
		},
	},
})
