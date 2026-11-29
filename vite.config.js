import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/Nutritrack-subscription-demo/',
  server: {
    port: 5173
  }
});