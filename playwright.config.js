import { defineConfig } from '@playwright/test'

// Default: build + preview locally. BASE_URL=<deployed url> tests a deploy.
const baseURL = process.env.BASE_URL

export default defineConfig({
  testDir: 'tests',
  use: { baseURL: baseURL ?? 'http://localhost:4173', channel: 'chrome' },
  webServer: baseURL
    ? undefined
    : {
        command: 'yarn build && yarn preview --port 4173 --strictPort',
        url: 'http://localhost:4173',
        reuseExistingServer: false,
      },
})
