import { defineConfig } from 'vite'
import business from './src/content/business.json'
import react from '@vitejs/plugin-react'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    react(),
    {
      name: 'business-metadata',
      transformIndexHtml(html) {
        return html.replace(/%(tel|email|instagram)%/g, (_, key: keyof typeof business) =>
          JSON.stringify(business[key]).slice(1, -1).replace(/</g, '\\u003c'),
        )
      },
    },
  ],
  build: {
    outDir: isSsrBuild ? 'dist/server' : 'dist',
  },
}))
