import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Link previews need absolute URLs. Vercel provides the production domain at build time.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
process.env.VITE_SITE_URL = host ? `https://${host}` : 'http://localhost:5173'

export default defineConfig({ plugins: [react()] })
