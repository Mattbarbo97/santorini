import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        cargoflow: resolve(__dirname, 'cargoflow/index.html'),
        garageflow: resolve(__dirname, 'garageflow/index.html'),
      },
    },
  },
});
