import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import routeSeoPlugin from './scripts/routeSeoPlugin.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), routeSeoPlugin()],
  assetsInclude: ['**/*.svga'],
  server: {
    host: true
  }
})
