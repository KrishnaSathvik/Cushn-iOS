import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/web/' : '/',
  plugins: [react()],
  server: { host: true },
  build: {
    outDir: '../website/web',
    emptyOutDir: true,
  },
}))
