import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite 工程构建配置（采用相对文根 ./，配合稳定依赖分包与业务懒加载最大化首屏与缓存效率）
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/lucide-react/')) {
            return 'vendor-icons';
          }
          return undefined;
        },
      },
    },
  },
  server: {
    port: 5173,
    open: false,
  },
});
