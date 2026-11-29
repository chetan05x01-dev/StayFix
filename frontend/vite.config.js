import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Bootstrap + icons se CSS ~317KB banta hai (gzip ~46KB - fine hai).
    // Ye sirf size warning tha, error nahi. Limit badha di taaki yellow na dikhe.
    chunkSizeWarningLimit: 1000,
    cssMinify: true,
  },
})
