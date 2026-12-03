import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // three.js is large by nature; silence the expected warning for that chunk.
    chunkSizeWarningLimit: 1200,
  },
})
