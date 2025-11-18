import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    postcss: './postcss.config.js',
  },
  optimizeDeps: {
    include: ["maplibre-gl"],
  },
  resolve: {
    dedupe: ["maplibre-gl"]
  },
  build: {
    sourcemap: process.env.NODE_ENV === 'development',
    commonjsOptions: {
      include: [/maplibre-gl/, /node_modules/],
    },
    rollupOptions: {
      output: {
        chunkFileNames: `[name].[hash].js`,
      },
    },
  }
})
