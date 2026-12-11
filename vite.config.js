import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

// https://vitejs.dev/config/
export default defineConfig({
  // GitHub Pages address: https://suzdeloffre.github.io/portfolio/
  base: '/portfolio/',
  plugins: [vue()],
  resolve: {
    alias: {
      // '@' maps to the src/ directory for clean imports
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
