/**
 * ✅ Secure & Optimized Vite Configuration for Production
 */

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

// ✅ ESM-compatible __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ✅ CSP configuration for secure API requests, HMR, and inline scripts
const cspHeaderDev = [
  "default-src 'self'",
  "connect-src 'self' https://api.rss2json.com ws://localhost:5173",
  "style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net",
  "script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net",
  "img-src 'self' https://miro.medium.com data:",
  "font-src 'self' data:",
  "worker-src 'self' blob:"
].join('; ');

const cspHeaderProd = [
  "default-src 'self'",
  "connect-src 'self' https://api.rss2json.com",
  "style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net",
  "script-src 'self' https://cdn.jsdelivr.net",
  "img-src 'self' https://miro.medium.com data:",
  "font-src 'self' data:",
  "worker-src 'self' blob:"
].join('; ');

export default defineConfig({
  plugins: [react()],
  
  // Mobile testing localhost
  server: {
    host: '0.0.0.0', // Allow access from network devices
    port: 5173,       // or your preferred port
    // Configure HMR for WebSocket
    hmr: {
      protocol: 'ws',
      host: 'localhost',
      port: 5173
    },
    // Add CSP header for development
    headers: {
      'Content-Security-Policy': cspHeaderDev
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },

  optimizeDeps: {
    exclude: ['lucide-react'],
  },

  build: {
    outDir: 'dist',
    target: 'es2020',
    minify: 'esbuild',
    sourcemap: false,
    cssCodeSplit: true,
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
        },
        // Inject CSP meta tag in production builds
        banner: `
          (function() {
            var meta = document.createElement('meta');
            meta.setAttribute('http-equiv', 'Content-Security-Policy');
            meta.setAttribute('content', "${cspHeaderProd.replace(/"/g, '\\"')}");
            document.head.insertBefore(meta, document.head.firstChild);
          })();
        `
      },
    },
  },
});