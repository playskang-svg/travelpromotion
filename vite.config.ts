import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'index.html'),
        japan: resolve(process.cwd(), 'japan/index.html'),
        vietnam: resolve(process.cwd(), 'vietnam/index.html'),
        bali: resolve(process.cwd(), 'bali/index.html'),
        hongkong: resolve(process.cwd(), 'hongkong/index.html'),
        taiwan: resolve(process.cwd(), 'taiwan/index.html'),
        about: resolve(process.cwd(), 'about/index.html'),
      },
    },
  },
});
