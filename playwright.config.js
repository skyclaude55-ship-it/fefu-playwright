const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  workers: 1,
  fullyParallel: false,
  retries: 0,
  timeout: 60000,
  expect: { timeout: 15000 },
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    trace: 'on',
    browserName: 'chromium',
    channel: process.env.PW_CHANNEL || undefined,
    locale: 'ru-RU',
    viewport: { width: 1440, height: 900 },
    actionTimeout: 15000,
    navigationTimeout: 40000,
  },
});
