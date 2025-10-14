import type {
	ServerTransaction,
	Transaction,
	Zero,
	ZeroOptions as ZeroOptionsType,
} from '@rocicorp/zero'
import type { DrizzleTransaction } from '@rocicorp/zero/server/adapters/drizzle'
import type { db } from '../db'
import type { CLientMutators } from './mutators-client'
import type { Schema } from './schema.gen'

export type { PullRow, QueryResultType, ZeRow } from '@rocicorp/zero'
export type { Schema } from './schema.gen'
export type ZeroOptions = ZeroOptionsType<Schema, CLientMutators>
export type ZeroClient = Zero<Schema, CLientMutators>
export type ZeroTableNames = keyof Schema['tables']

export type ClientTx = Transaction<Schema>
export type ServerTx = ServerTransaction<Schema, unknown>
export type DrizzleServerTx = ServerTransaction<
	Schema,
	DrizzleTransaction<typeof db>
>
