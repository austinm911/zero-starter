/// <reference types="@cloudflare/workers-types" />

import type { web } from './alchemy.run'

export type WebEnv = typeof web.Env

declare module 'cloudflare:workers' {
	namespace Cloudflare {
		export interface Env extends WebEnv {}
	}
}
