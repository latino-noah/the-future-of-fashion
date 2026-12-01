import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Three.js wordt via een dynamische import (Hero → ModelStage) los geladen
    chunkSizeWarningLimit: 900,
  },
});
