import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
import { aliases } from '../aliases.ts';

export default defineConfig({
  // GitHub Pages serves the site under /daylight-ui/ (DOCS_BASE=/daylight-ui/).
  base: process.env.DOCS_BASE || '/',
  root: fileURLToPath(new URL('.', import.meta.url)),
  // The built registry (public/r) is served next to the docs.
  publicDir: fileURLToPath(new URL('../public', import.meta.url)),
  plugins: [react(), tailwindcss()],
  resolve: { alias: aliases },
  server: { port: 5199, strictPort: true },
  preview: { port: 5199, strictPort: true },
  build: { outDir: fileURLToPath(new URL('../dist', import.meta.url)), emptyOutDir: true },
});
