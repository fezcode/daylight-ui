import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { aliases } from './aliases.ts';

export default defineConfig({
  plugins: [react()],
  resolve: { alias: aliases },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./test/setup.ts'],
    include: ['registry/**/*.test.ts', 'registry/**/*.test.tsx', 'test/**/*.test.ts', 'test/**/*.test.tsx'],
    css: false,
  },
});
