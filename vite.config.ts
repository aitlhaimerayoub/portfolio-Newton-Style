import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Relative base: the build works at a domain root or in any sub-folder.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
