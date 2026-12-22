import { defineConfig } from '@playwright/test'

const production = process.env.TEST_PREVIEW === '1'
const baseURL = production ? 'http://127.0.0.1:4189' : 'http://127.0.0.1:5189'

export default defineConfig({
  testDir: './tests',
  use: { baseURL },
  webServer: {
    command: `npm run ${production ? 'preview' : 'dev'} -- --host 127.0.0.1 --port ${new URL(baseURL).port} --strictPort`,
    url: baseURL,
  },
})
