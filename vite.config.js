import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'serve-curriculo-index',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (req.url === '/curriculo' || req.url === '/curriculo/') {
            req.url = '/curriculo/index.html'
          }
          next()
        })
      },
    },
  ],
})
