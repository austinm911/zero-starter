import { builder } from '@repo/core/zero/schema.gen.ts'
import { syncedQuery, syncedQueryWithContext } from '@rocicorp/zero'
import z from 'zod'

export const queries = {
	user: syncedQueryWithContext(
		'user',
		z.tuple([]),
		(userID: string | undefined) =>
			builder.user.where('id', userID ?? '').one(),
	),

	users: syncedQuery('users', z.tuple([]), () =>
		builder.user.orderBy('createdAt', 'desc').limit(1_000),
	),
}
