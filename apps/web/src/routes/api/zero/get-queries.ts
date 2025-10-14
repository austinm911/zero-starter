// import { auth } from '@repo/core/auth/auth.ts'
import { schema } from '@repo/core/zero/schema.gen.ts'
import { type ReadonlyJSONValue, withValidation } from '@rocicorp/zero'
import { handleGetQueriesRequest } from '@rocicorp/zero/server'
import { createFileRoute } from '@tanstack/react-router'
import { json } from '@tanstack/react-start'
import { queries } from '@/zero/queries'

const validated = Object.fromEntries(
	Object.values(queries).map((q) => [q.queryName, withValidation(q)]),
)

export const Route = createFileRoute('/api/zero/get-queries')({
	server: {
		handlers: {
			POST: async ({ request }) => {
				// TODO: Add authentication
				// const session = await auth.api.getSession(request)
				// const userID = session?.user.id
				// if (!session) {
				// 	return json({ error: 'Unauthorized' }, { status: 401 })
				// }
				return json(
					await handleGetQueriesRequest(
						(name, args) => getQuery('anon', name, args),
						schema,
						request,
					),
				)
			},
		},
	},
})

function getQuery(
	userID: string | undefined,
	name: string,
	args: readonly ReadonlyJSONValue[],
) {
	const q = validated[name]
	if (!q) {
		throw new Error(`Unknown query: ${name}`)
	}
	return { query: q(userID, ...args) }
}
