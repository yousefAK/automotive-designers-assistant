import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: {
    // It tells Vite to listen on all network interfaces,
    // Vite can be reachable from outside your computer—for example, from another device or a Docker container
    host: '0.0.0.0',
    proxy: { '/api': process.env.API_PROXY_TARGET ?? '0.0.0.0' },
  },
})
