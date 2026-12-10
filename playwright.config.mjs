import { defineConfig } from '@playwright/test';

const port = 4174;
const baseURL = 'http://127.0.0.1:' + port;

export default defineConfig({
  testDir: 'tests',
  workers: 2,
  use: {
    baseURL,
    viewport: { width: 1180, height: 820 },
    hasTouch: true,
    serviceWorkers: 'block',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'node dev/serve.mjs',
    env: { JOJO_DEV_PORT: String(port) },
    url: baseURL,
    reuseExistingServer: false,
  },
});
