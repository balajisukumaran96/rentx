/// <reference types="vitest" />
import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  build: {
    outDir: 'build',
  },
  server: {
    port: 8000,
  },
  test: {
    globals: true,
  },
  define: {
    __API_HOST__: `"${process.env.VITE_API_HOST || 'http://localhost:8080'}"`,
    __STRIPE_PUBLISHABLE_KEY__: `"${process.env.VITE_STRIPE_PUBLISHABLE_KEY || ''}"`,
    __STRIPE_SECRET_KEY__: `"${process.env.VITE_STRIPE_SECRET_KEY || ''}"`,
  },
});
