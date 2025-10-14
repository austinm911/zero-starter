import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tsconfigPaths from 'vite-tsconfig-paths'

// Vite configuration for the UI package and Storybook
export default defineConfig({
	plugins: [react(), tsconfigPaths()],
})
