import { defineConfig, mergeConfig } from 'vitest/config'
import baseConfig from './vitest.config.ts'

if (!process.env.TEST_DATABASE_URL?.trim()) {
  throw new Error('TEST_DATABASE_URL is required for integration tests. Set it to a dedicated test database.')
}

export default mergeConfig(baseConfig, defineConfig({
  test: {
    include: ['test/updates.integration.test.ts'],
  },
}))
