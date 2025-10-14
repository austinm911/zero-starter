import type {
	CustomMutatorDefs,
	InsertValue,
	Transaction,
} from '@rocicorp/zero'
import type { AuthData } from '../auth/types'
import type { Schema, schema } from './schema.gen'

export function createClientMutators(authData: AuthData) {
	return {
		user: {
			create: async (
				tx: Transaction<Schema>,
				input: InsertValue<typeof schema.tables.user>,
			) => {
				try {
					await tx.mutate.user.insert(input)
				} catch (err) {
					console.error('error adding user', err)
					throw err
				}
			},

			delete: async (tx: Transaction<Schema>, userId: string) => {
				
				await tx.mutate.user.delete({
					id: userId,
				})
			},
		},
	} as const satisfies CustomMutatorDefs
}

export type CLientMutators = ReturnType<typeof createClientMutators>
