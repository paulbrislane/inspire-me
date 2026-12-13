import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  define: {
    __HOSTED_API__: JSON.stringify(process.env.VERCEL === '1'),
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    coverage: {
      include: ['src/**/*.{ts,tsx}', 'api/**/*.ts', 'server/**/*.ts'],
      exclude: ['src/main.tsx', 'src/vite-env.d.ts', 'src/data/**'],
    },
  },
});
