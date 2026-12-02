import { defineConfig } from '@playwright/test'

// Default: build + preview locally. BASE_URL=<deployed url> tests a deploy.
const baseURL = process.env.BASE_URL

export default defineConfig({
  testDir: 'tests',
  use: {
    baseURL: baseURL ?? 'http://localhost:4173',
    // CI uses the runner's preinstalled Chrome; locally the bundled Chromium,
    // so a test run doesn't open the user's own Chrome
    channel: process.env.CI ? 'chrome' : undefined,
  },
  webServer: baseURL
    ? undefined
    : {
        command: 'yarn build && yarn preview --port 4173 --strictPort',
        url: 'http://localhost:4173',
        reuseExistingServer: false,
      },
})
