import { defineConfig, devices } from '@playwright/test';
const url = 'http://127.0.0.1:4174/vibe-coding-course/';
export default defineConfig({
  testDir: './e2e', outputDir: './test-results', timeout: 60_000, retries: process.env.CI ? 1 : 0, forbidOnly: !!process.env.CI, reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: { baseURL: url, trace: 'retain-on-failure', locale: 'zh-TW' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'], viewport: { width: 360, height: 740 } } },
    // iPhone 尺寸加上 Safari 的瀏覽器引擎；和真的 iPhone 接近，但不完全一樣
    { name: 'iphone', use: { ...devices['iPhone 14'] } },
  ],
  webServer: { command: 'node scripts/serve.mjs', url, reuseExistingServer: !process.env.CI },
});
