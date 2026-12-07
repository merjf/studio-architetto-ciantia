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
    // `firebase emulators:start --only functions` serves the contact API locally.
    proxy: {
      '/api/contact': {
        target: 'http://127.0.0.1:5001',
        rewrite: () => '/salvatoreciantiaarchitet-56b67/europe-west1/contact',
      },
    },
  },
});
