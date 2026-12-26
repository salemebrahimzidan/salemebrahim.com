import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function serveWebsiteDesignPage() {
  const rewrite = (url?: string) => {
    if (url === '/tasmeem-mawaqi' || url === '/tasmeem-mawaqi/') {
      return '/tasmeem-mawaqi/index.html'
    }
    return url
  }

  return {
    name: 'serve-website-design-page',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        req.url = rewrite(req.url)
        next()
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        req.url = rewrite(req.url)
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [serveWebsiteDesignPage(), react(), tailwindcss()],
})