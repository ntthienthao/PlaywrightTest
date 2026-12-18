import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

const testEnv = process.env.TEST_ENV || 'dev';
dotenv.config({ path: `config/environments/${testEnv}.env` });

export default defineConfig({
  testDir: './src',
  // automationexercise.com is a shared public demo that rejects requests with
  // "heavy load (queue full)" when busy: retry so its outages don't fail the run.
  retries: process.env.CI ? 2 : 1,
  use: { baseURL: process.env.BASE_URL, trace: 'retain-on-failure' },
  reporter: [
  ['list'],
  ['html', {
    outputFolder: 'playwright-report',
    open: 'never',
  }],
],
  projects: [
    { name: 'e2e-chromium', testDir: './src/e2e', use: { ...devices['Desktop Chrome'] } },
    { name: 'api', testDir: './src/api-tests', use: { baseURL: process.env.API_BASE_URL } },
  ],
});