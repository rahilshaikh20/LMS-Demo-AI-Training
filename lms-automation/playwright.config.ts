import { defineConfig, devices } from '@playwright/test';
import { config as loadEnv } from 'dotenv';
import { frameworkConfig } from './src/config/framework.config.js';

// Load optional root .env (e.g. TEST_ENV selector) without overriding CLI vars.
loadEnv();

/**
 * Centralized Playwright configuration.
 *
 * All runtime values (base URL, browser, headless, timeout, retries) are driven by
 * the environment-specific config loaded in framework.config.ts, so the same suite
 * runs unchanged across QA / UAT / PROD and in CI.
 *
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './src/tests',

  // Per-test timeout, sourced from <env>.env (TIMEOUT).
  timeout: frameworkConfig.timeout,

  expect: {
    timeout: 10_000,
  },

  // Run tests within files in parallel for speed.
  fullyParallel: true,

  // Fail the build on CI if test.only is accidentally committed.
  forbidOnly: !!process.env.CI,

  // Retries from config; CI can still override via env.
  retries: process.env.CI ? frameworkConfig.retryCount : frameworkConfig.retryCount,

  // Limit workers on CI for stability; use all cores locally.
  workers: process.env.CI ? 2 : undefined,

  // HTML (built-in) + Allure + list reporters.
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html-report', open: 'never' }],
    ['allure-playwright', { resultsDir: 'reports/allure-results' }],
    ['junit', { outputFile: 'reports/junit/results.xml' }],
  ],

  outputDir: 'reports/test-artifacts',

  use: {
    baseURL: frameworkConfig.baseUrl,
    headless: frameworkConfig.headless,
    actionTimeout: 15_000,
    navigationTimeout: 30_000,

    // Diagnostics: trace, screenshot, and video retained only on failure.
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
