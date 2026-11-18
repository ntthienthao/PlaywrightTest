import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

const testEnv = process.env.TEST_ENV || 'dev';
dotenv.config({ path: `config/environments/${testEnv}.env` });

export default defineConfig({
  testDir: './src',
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