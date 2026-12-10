import { configDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    reporters: ['verbose'],
    testTimeout: 15000,
    hookTimeout: 120000,
    fileParallelism: false,
    // Usa node:test y lo ejecuta CI aparte.
    exclude: [...configDefaults.exclude, 'scripts/release.test.mjs'],
  },
});
