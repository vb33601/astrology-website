import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        secure: false,
        // Bypass proxy if server is not running (prevents socket hang up)
        bypass: (_req, _res, _proxyOptions) => {
          // Don't bypass, let the error handling in the frontend deal with it
          return null;
        },
        // Configure proxy error handling
        configure: (proxy, _options) => {
          proxy.on('error', (err, _req, _res) => {
            // Log proxy errors but don't crash the dev server
            if (err.message?.includes('socket hang up') || err.message?.includes('ECONNREFUSED')) {
              console.log('[Proxy] Backend server not available at localhost:3001');
              console.log('[Proxy] Start the server with: cd server && node server.js');
            }
          });
        }
      }
    }
  }
})
