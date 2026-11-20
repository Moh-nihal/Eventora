import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // 5173 is Vite's default but is often taken on this machine.
  server: { port: 5180 },
  build: { outDir: 'dist', assetsInlineLimit: 0 },
});
