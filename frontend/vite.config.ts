import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      // Add browser-compatible modules
      crypto: 'crypto-js'
    }
  },
  // ...existing config...
})
