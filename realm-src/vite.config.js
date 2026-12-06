import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Builds straight into the site's /realm folder (served at www.td1.world/realm).
export default defineConfig({
  plugins: [react()],
  base: '/realm/',
  build: { outDir: '../realm', emptyOutDir: true },
  server: { port: 3000 },
});
