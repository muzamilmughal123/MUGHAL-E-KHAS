import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Serve .jfif (JPEG) brand assets with the correct MIME type
const jfifMime = () => {
  const mw = (req, res, next) => {
    if (req.url?.split('?')[0].toLowerCase().endsWith('.jfif')) {
      const writeHead = res.writeHead.bind(res)
      res.writeHead = (code, ...rest) => {
        res.setHeader('Content-Type', 'image/jpeg')
        const headers = rest.find((r) => r && typeof r === 'object')
        if (headers) headers['Content-Type'] = 'image/jpeg'
        return writeHead(code, ...rest)
      }
    }
    next()
  }
  return {
    name: 'jfif-mime',
    configureServer(server) {
      server.middlewares.use(mw)
    },
    configurePreviewServer(server) {
      server.middlewares.use(mw)
    },
  }
}

export default defineConfig({
  plugins: [react(), jfifMime()],
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', '@react-three/fiber', '@react-three/drei'],
          gsap: ['gsap'],
        },
      },
    },
  },
})
