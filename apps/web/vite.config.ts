import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import alchemy from 'alchemy/cloudflare/tanstack-start'
import { defineConfig, type PluginOption } from 'vite'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig({
	envDir: '../..',
	// This will show more of the stack trace of `Internal server error: __filename is not defined`
	define: {
		// Polyfill Node.js globals for Cloudflare Workers with debugging
		__filename: 'globalThis.__polyfillFilename',
		__dirname: 'globalThis.__polyfillDirname',
	},
	plugins: [
		tsconfigPaths(),
		tailwindcss(),
		alchemy() as PluginOption,
		tanstackStart({
			router: {
				routeToken: 'layout',
			},
		}),
		viteReact(),
	],
})
