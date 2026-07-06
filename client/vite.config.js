import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Client runs on 5173, API on 5000.
// All /api requests are proxied to the Express server so the frontend can use
// relative paths like axios.get('/api/hotels').
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
