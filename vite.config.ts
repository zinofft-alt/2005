import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(({ command }) => {
  const isProd = command === 'build';
  return {
    // ⚠️ غيّر 'YOUR_REPO_NAME' إلى اسم مستودعك على GitHub بالضبط
    // مثال: إذا كان الرابط https://github.com/ahmed/alu-qc  →  اكتب '/alu-qc/'
    base: isProd ? '/YOUR_REPO_NAME/' : './',
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
