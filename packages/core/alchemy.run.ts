import { env as serverEnv } from '@repo/env/server'
import type {} from 'alchemy'
import alchemy from 'alchemy'
import * as docker from 'alchemy/docker'
import { Redacted } from 'effect'

const app = await alchemy('core')
const DATABASE_NAME = serverEnv.PG_DB_NAME
const stage = app.stage

const PG_PASSWORD = serverEnv.PG_PASSWORD
const PG_USER = serverEnv.PG_USER
const PG_DB_NAME = serverEnv.PG_DB_NAME
const PG_EXTERNAL_PORT = serverEnv.PG_EXTERNAL_PORT

const postgresVolume = await docker.Volume('pg-volume', {
	name: `${DATABASE_NAME}-pg-${stage}`,
	labels: [
		{
			name: 'alchemy.dev/app',
			value: 'database',
		},
	],
})

// Pull PG Image
const postgresImage = await docker.RemoteImage('postgres-image', {
	name: 'postgres',
	tag: 'alpine',
})

// Run Postgres container with persistent volume
export const postgres = await docker.Container('postgres', {
	image: postgresImage.imageRef,
	removeOnExit: true,
	// NOTE: This needs to be consistent with the ENV VAR for Zero Cache to connect
	name: `${DATABASE_NAME}`,
	ports: [{ external: PG_EXTERNAL_PORT, internal: 5432 }],
	volumes: [
		{
			hostPath: postgresVolume.name,
			containerPath: '/var/lib/postgresql/data',
		},
	],
	environment: {
		POSTGRES_PASSWORD: Redacted.value(PG_PASSWORD),
		POSTGRES_USER: PG_USER,
		POSTGRES_DB: PG_DB_NAME,
	},
	healthcheck: {
		cmd: ['pg_isready', '-U', PG_USER, '-d', PG_DB_NAME],
		interval: '10s',
		timeout: '5s',
		retries: 5,
	},
	command: [
		'postgres',
		'-c',
		'wal_level=logical',
		'-c',
		'max_wal_senders=10',
		'-c',
		'max_replication_slots=10',
	],
	restart: 'always',
	start: true,
})

const postgresUrl =
	`postgresql://${PG_USER}:${PG_PASSWORD}@localhost:${PG_EXTERNAL_PORT}/${PG_DB_NAME}` as const

export const coreBindings = {
	DATABASE_URL: alchemy.secret(postgresUrl),
}

console.log({
	postgresUrl,
})

await app.finalize()
