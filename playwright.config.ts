import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  // Run tests sequentially
  fullyParallel: false,

  // Fail if test.only is committed
  forbidOnly: !!process.env.CI,

  // Retry failed tests only on CI
  retries: process.env.CI ? 2 : 0,

  // Run one worker while learning
  workers: 1,

  // HTML Report
  reporter: 'html',

  use: {
    // Launch browser in headed mode
    headless: false,

    // Capture trace on first retry
    trace: 'on-first-retry',

    // Take screenshot only on failure
    screenshot: 'only-on-failure',

    // Record video only on failure
    video: 'retain-on-failure',

    // Maximum time to wait for actions
    actionTimeout: 50000,

    // Maximum time to wait for navigation
    navigationTimeout: 30000,
  },

  projects: [
    {
      name: 'Google Chrome',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',
      },
    },
  ],
});