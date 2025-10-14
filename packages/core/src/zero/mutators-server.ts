import type { CustomMutatorDefs } from '@rocicorp/zero/pg'
import type { AuthData } from '../auth/types'
import { createClientMutators } from './mutators-client'
import type { DrizzleServerTx } from './types'

interface CreateServerMutatorsInput {
	authData: AuthData
	_asyncTasks?: (() => Promise<void>)[] // For out-of-transaction async work
}

export function createServerMutators(args: CreateServerMutatorsInput) {
	const clientMutators = createClientMutators(args.authData)

	return {
		...clientMutators,
	} as const satisfies CustomMutatorDefs<DrizzleServerTx>
}

export type ServerMutators = ReturnType<typeof createServerMutators>
