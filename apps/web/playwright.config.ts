import { defineConfig, devices } from '@playwright/test'
export default defineConfig({
	globalSetup: './e2e/global-setup',
	testDir: './tests/playwright',
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 2 : 0,
	workers: process.env.CI ? 1 : undefined,
	reporter: 'html',
	timeout: 90 * 1000,
	expect: { timeout: 25 * 1000 },
	use: {
		actionTimeout: 25 * 1000,

		baseURL: process.env.BASE_URL || 'http://localhost:3000',
		trace: 'on-first-retry',

		storageState: './tests/auth.json',

		screenshot: 'only-on-failure',

		contextOptions: {
			reducedMotion: 'reduce'
		}
	},
	testMatch: /.*\.spec\.ts/,
	projects: [
		{
			name: 'chromium',
			use: { ...devices['Desktop Chrome'] }
		},
		{
			name: 'firefox',
			use: { ...devices['Desktop Firefox'] }
		},
		{
			name: 'webkit',
			use: { ...devices['Desktop Safari'] }
		}
	],
	webServer: {
		command: 'pnpm start',
		url: 'http://localhost:3333',
		timeout: 120 * 1000,
		reuseExistingServer: true,
  	},
})

declare const process: any
