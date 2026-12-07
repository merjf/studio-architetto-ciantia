import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Keep "build" so firebase.json (hosting.public) keeps working.
    outDir: 'build',
    sourcemap: false,
    assetsInlineLimit: 4096,
  },
  server: {
    port: 3000,
  },
});
