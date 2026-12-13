import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    testMatch: ['**/mobileScrollbar.spec.ts', '**/mobileTouchSelection.spec.ts', '**/mobileAutocomplete.spec.ts'],
    fullyParallel: false,
    reporter: 'line',
    use: {
        baseURL: 'http://127.0.0.1:5174',
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        trace: 'on-first-retry',
    },
    projects: [
        { name: 'chromium-android', use: { ...devices['Pixel 7'] } },
        { name: 'webkit-ios', use: { ...devices['iPhone 13'] } },
        { name: 'firefox-touch', use: { browserName: 'firefox', viewport: { width: 390, height: 844 }, hasTouch: true } },
    ],
    webServer: {
        command: 'npm run dev -- --host 127.0.0.1 --port 5174 --strictPort',
        url: 'http://127.0.0.1:5174',
        reuseExistingServer: !process.env.CI,
    },
});
