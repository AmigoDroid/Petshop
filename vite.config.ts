import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Fontes sempre em arquivo: a política de segurança (CSP) bloqueia fontes embutidas no CSS.
  build: { assetsInlineLimit: 0 },
})
