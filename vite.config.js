import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves the site from https://shubhamram1718.github.io/CABZY/,
// so production builds use that sub-path. `npm run dev` stays at http://localhost:5174/.
// If you rename the GitHub repo, change '/CABZY/' to match.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/CABZY/' : '/',
  plugins: [react()],
  server: { port: 5174, strictPort: true },
}))
