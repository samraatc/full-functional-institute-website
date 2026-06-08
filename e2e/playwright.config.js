import { defineConfig, devices } from '@playwright/test';

/**
 * DCC Infotech — Playwright Configuration
 *
 * Requires both servers running:
 *   server: http://localhost:5000
 *   client: http://localhost:5173 (or use VITE_BASE_URL env var)
 *   admin:  http://localhost:5174 (or use ADMIN_BASE_URL env var)
 */

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect:  { timeout: 8_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries:    process.env.CI ? 2 : 0,
  workers:    process.env.CI ? 1 : undefined,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],

  use: {
    baseURL:           process.env.VITE_BASE_URL || 'http://localhost:5173',
    trace:             'on-first-retry',
    screenshot:        'only-on-failure',
    video:             'retain-on-failure',
    actionTimeout:     10_000,
    navigationTimeout: 20_000,
  },

  projects: [
    {
      name: 'chromium',
      use:  { ...devices['Desktop Chrome'] },
    },
    {
      name: 'mobile-chrome',
      use:  { ...devices['Pixel 5'] },
      testMatch: '**/public/**',   // Public site only on mobile
    },
    {
      name: 'admin',
      use:  {
        ...devices['Desktop Chrome'],
        baseURL: process.env.ADMIN_BASE_URL || 'http://localhost:5174',
      },
      testMatch: '**/admin/**',
    },
  ],
});
