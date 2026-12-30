import { defineConfig } from 'vite'
import laravel from 'laravel-vite-plugin'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { existsSync } from 'node:fs'

// app.js ikut bila masih ada, karena halaman welcome bawaan Laravel memakainya.
const input = ['resources/css/app.css', 'resources/js/app.jsx', 'resources/js/app.js'].filter((f) => existsSync(f))

export default defineConfig({
  plugins: [
    laravel({ input, refresh: true }),
    react(),
    tailwindcss(),
  ],
  resolve: { alias: { '@': '/resources/js' } },
})
