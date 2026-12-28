import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Repository-based GitHub Pages: https://<user>.github.io/shakhawat/
// For a custom domain or user site, set VITE_BASE=/ at build time.
export default defineConfig({
  base: process.env.VITE_BASE || '/shakhawat/',
  plugins: [react()],
})
