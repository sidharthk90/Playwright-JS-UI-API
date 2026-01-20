// @ts-check
import { defineConfig, devices } from '@playwright/test';
// const dotenv = require('dotenv');

// dotenv.config({
//   // path : `./env/.env.dev2`,
//   path : `./env/.env.${process.env.ENV}`,
// })

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: false,
  retries: 2,
  reporter: [
    ['list'],
    ['html'],
    ['junit', { outputFile: './test-results/junit-reports.xml', embedAnnotationsAsProperites: true}],
    ['allure-playwright']],
  workers: 1,


  /* Max time a test can run for */
  timeout: 0,
  expect:{
    timeout: 5000
  },
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    browserName : 'chromium',
    session: 'retain',
    headless: false,
    actionTimeout: 30000,
    video: "off",
    screenshot: "only-on-failure",
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], 
      viewport:{ width: 1792, height: 1018 }
      }
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

