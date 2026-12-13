import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './tests',
  use: { ...devices['iPhone 13'], baseURL: 'http://127.0.0.1:4179' },
  webServer: { command: 'npx vite --config demo/vite.config.ts --host 127.0.0.1 --port 4179', url: 'http://127.0.0.1:4179', reuseExistingServer: !process.env.CI, timeout: 60_000 },
});
