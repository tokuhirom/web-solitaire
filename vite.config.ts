import { defineConfig } from 'vite';

export default defineConfig({
  base: '/web-solitaire/',
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
  server: {
    port: 3000,
    open: true,
  },
});
