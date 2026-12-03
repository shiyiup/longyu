import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite 工程构建配置（采用相对文根 ./，同时兼容 GitHub Pages 子路径、本地开发与独立域名）
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
});
