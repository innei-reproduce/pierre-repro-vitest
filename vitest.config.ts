import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
  },
  optimizeDeps: {
    include: ['@pierre/diffs'],
  },
})
