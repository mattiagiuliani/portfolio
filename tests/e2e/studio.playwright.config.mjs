import { defineConfig, devices } from '@playwright/test'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../../', import.meta.url))
export default defineConfig({
  testDir: './studio',
  outputDir: './artifacts/studio-results',
  workers: 1,
  retries: 0,
  timeout: 30_000,
  reporter: [
    ['list'],
    ['html', { outputFolder: './artifacts/studio-report', open: 'never' }],
  ],
  use: {
    baseURL: 'http://127.0.0.1:4181',
    headless: true,
    trace: 'retain-on-failure',
  },
  webServer: {
    command:
      'node frontend/portfolio/node_modules/next/dist/bin/next start frontend/portfolio -p 4181 -H 127.0.0.1',
    cwd: root,
    url: 'http://127.0.0.1:4181',
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
    env: {
      PORTFOLIO_API_URL: 'http://127.0.0.1:1',
      NEXT_PUBLIC_API_URL: 'http://127.0.0.1:1',
    },
  },
  projects: [
    {
      name: 'tablet',
      use: { browserName: 'chromium', viewport: { width: 768, height: 1024 } },
    },
    {
      name: 'landscape',
      use: { browserName: 'chromium', viewport: { width: 844, height: 390 } },
    },
    {
      name: 'desktop',
      use: { browserName: 'chromium', viewport: { width: 1440, height: 1000 } },
    },
    {
      name: 'mobile',
      use: {
        ...devices['iPhone 13'],
        browserName: 'chromium',
        viewport: { width: 390, height: 844 },
      },
    },
    {
      name: 'small-mobile',
      use: {
        browserName: 'chromium',
        viewport: { width: 320, height: 568 },
        isMobile: true,
        hasTouch: true,
      },
    },
    {
      name: 'compact-mobile',
      use: {
        browserName: 'chromium',
        viewport: { width: 375, height: 667 },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
})
