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
        devDemand: resolve(__dirname, 'dev-sob-demanda/index.html'),
        connect: resolve(__dirname, 'connect/index.html'),
        agenda: resolve(__dirname, 'agenda/index.html'),
        barbearia: resolve(__dirname, 'barbearia/index.html'),
        advocacia: resolve(__dirname, 'advocacia/index.html'),
        demo: resolve(__dirname, 'demo/index.html'),
        cargoflow: resolve(__dirname, 'cargoflow/index.html'),
        garageflow: resolve(__dirname, 'garageflow/index.html'),
        rdo: resolve(__dirname, 'rdo/index.html'),
        palletflow: resolve(__dirname, 'palletflow/index.html'),
        fluxsis: resolve(__dirname, 'fluxsis/index.html'),
        verotasks: resolve(__dirname, 'verotasks/index.html'),
        sismed: resolve(__dirname, 'sismed/index.html'),
        obrasflow: resolve(__dirname, 'obrasflow/index.html'),
      },
    },
  },
});
