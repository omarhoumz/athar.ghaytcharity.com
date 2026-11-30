import { defineConfig } from '@playwright/test'

// Runs against the production build, not the dev server.
export default defineConfig({
  testDir: 'tests',
  use: { baseURL: 'http://localhost:4173', channel: 'chrome' },
  webServer: {
    command: 'yarn build && yarn preview --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: false,
  },
})
