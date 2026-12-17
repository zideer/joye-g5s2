import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-g5s2/
export default defineConfig({
  base: '/joye-g5s2/',
  server: {
    port: 5182,
    open: false
  },
  preview: {
    port: 4182
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
