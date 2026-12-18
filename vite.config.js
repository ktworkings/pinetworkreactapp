import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Standalone React app — no Express backend in this project. The /send
 * relay lives on an external host (see src/sender.js). No dev proxy is
 * needed because the client calls the relay via its absolute URL.
 */
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
