import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:50001',
        changeOrigin: true,
        secure: false,
        configure: (proxy, options) => {
          proxy.on('error', (err, req, res) => {
            console.log('Proxy error:', err.message);
            // Try alternative ports if the main port fails
            if (err.code === 'ECONNREFUSED') {
              console.log('Trying alternative ports...');
              // Try ports 5000, 5001, etc.
              for (let port = 5000; port <= 5010; port++) {
                try {
                  proxy.forward(req, res, `http://localhost:${port}`);
                  break;
                } catch (e) {
                  console.log(`Port ${port} also failed`);
                }
              }
            }
          });
          proxy.on('proxyReq', (proxyReq, req, res) => {
            console.log('Proxying:', req.method, req.url, '→', options.target);
          });
        },
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
  define: {
    global: 'globalThis',
  },
}) 