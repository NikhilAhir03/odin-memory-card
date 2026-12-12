import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// A relative base keeps the build working from any folder or sub-path.
export default defineConfig({
  base: './',
  plugins: [react()],
})
