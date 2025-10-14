import { env as cloudflareEnv } from 'cloudflare:workers'
// import { auth } from '@repo/core/auth/auth.ts'
import { createServerMutators } from '@repo/core/zero/mutators-server.ts'
import { schema } from '@repo/core/zero/schema.gen.ts'
import { PushProcessor } from '@rocicorp/zero/pg'
import { zeroPostgresJS } from '@rocicorp/zero/server/adapters/postgresjs'
import { createFileRoute } from '@tanstack/react-router'
import { json } from '@tanstack/react-start'
import postgres from 'postgres'
import type { web } from '@/alchemy'

// apps/web/env.d.ts types `cloudflareEnv` but you can also do it this way.
const env = cloudflareEnv as typeof web.Env

export const Route = createFileRoute('/api/zero/mutate')({
	server: {
		handlers: {
			POST: async ({ request }) => {
				// TODO: Add authentication
				// const session = await auth.api.getSession(request)
				// const userID = session?.user.id

				// if (!session) {
				// 	return json({ error: 'Unauthorized' }, { status: 401 })
				// }

				// ✅ Create processor inside each request handler
				const processor = new PushProcessor(
					zeroPostgresJS(schema, postgres(env.DATABASE_URL)),
				)

				try {
					const result = await processor.process(
						createServerMutators({ authData: { userId: 'anon' } }),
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
