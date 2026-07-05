import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Relative base so the built site works under any path (subfolders, static
  // hosts, or opened locally) instead of only from the domain root.
  base: './',
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
})
