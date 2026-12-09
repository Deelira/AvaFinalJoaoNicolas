import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Porta 5173: é a origem que o backend libera no CORS (padrão do professor).
  server: {
    port: 5173,
  },
})
