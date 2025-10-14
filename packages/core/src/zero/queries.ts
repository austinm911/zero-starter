import { syncedQuery, syncedQueryWithContext } from '@rocicorp/zero'
import z from 'zod'
import { builder } from './schema.gen'

export const queries = {
	user: syncedQueryWithContext(
		'user',
		z.tuple([]),
		(userID: string | undefined) =>
			builder.user.where('id', userID ?? '').one(),
	),

	// Query to get all users ordered by creation date (most recent first)
	users: syncedQuery('users', z.tuple([]), () =>
		builder.user.orderBy('createdAt', 'desc').limit(1_000),
	),

	accountPreload: syncedQuery('accountPreload', z.tuple([]), () =>
		builder.account.orderBy('createdAt', 'desc').limit(1_000),
	),
}
