import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import genieSessionHandler from './api/genie-session.js'

function genieApiPlugin() {
  return {
    name: 'genie-session-middleware',
    configureServer(server) {
      server.middlewares.use('/api/genie-session', (req, res) => {
        genieSessionHandler(req, res)
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), genieApiPlugin()],
  base: './',
})
