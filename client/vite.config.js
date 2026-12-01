import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000', // local Express backend (connects to Neon)
        changeOrigin: true,
      },
    },
  },
  resolve: {
    alias: {
      '@': import.meta.dirname + '/src', // Vite 8: replace deprecated __dirname
    },
  },
})
