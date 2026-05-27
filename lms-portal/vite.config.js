import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api/jsonplaceholder': {
        target: 'https://jsonplaceholder.typicode.com',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/api\/jsonplaceholder/, ''),
      },
      '/api/fakerest': {
        target: 'https://fakerestapi.azurewebsites.net',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/api\/fakerest/, ''),
      },
      '/api/contact': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
      '/api/health': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
  preview: {
    proxy: {
      '/api/jsonplaceholder': {
        target: 'https://jsonplaceholder.typicode.com',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/api\/jsonplaceholder/, ''),
      },
      '/api/fakerest': {
        target: 'https://fakerestapi.azurewebsites.net',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/api\/fakerest/, ''),
      },
      '/api/contact': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
      '/api/health': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
})
