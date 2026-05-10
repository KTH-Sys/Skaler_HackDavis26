import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Proxy /api/* to the Next.js backend so the frontend can call relative URLs
// during development. In production both can deploy separately.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
});
