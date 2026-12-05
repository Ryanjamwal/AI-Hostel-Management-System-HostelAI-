import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { ServerResponse } from 'node:http'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
        configure: (proxy) => {
          proxy.on('error', (_err, _req, res) => {
            if (res instanceof ServerResponse && !res.headersSent) {
              res.writeHead(503, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ error: 'Backend API offline. Operating in demo mode.' }));
            }
          });
        },
      },
    },
  },
})
