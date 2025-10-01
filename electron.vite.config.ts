import { defineConfig, externalizeDepsPlugin } from 'electron-vite';
import { resolve } from 'path';
import react from '@vitejs/plugin-react';

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()],
    resolve: {
      alias: {
        '@common': resolve(__dirname, 'src/common'),
        '@main': resolve(__dirname, 'src/main')
      }
    },
    build: {
      sourcemap: true,
      outDir: 'dist/main',
      rollupOptions: {
        input: resolve(__dirname, 'src/main/main.ts')
      }
    }
  },
  preload: {
    plugins: [externalizeDepsPlugin()],
    resolve: {
      alias: {
        '@common': resolve(__dirname, 'src/common'),
        '@preload': resolve(__dirname, 'src/preload')
      }
    },
    build: {
      sourcemap: true,
      outDir: 'dist/preload',
      rollupOptions: {
        input: resolve(__dirname, 'src/preload/preload.ts')
      }
    }
  },
  renderer: {
    resolve: {
      alias: {
        '@common': resolve(__dirname, 'src/common'),
        '@renderer': resolve(__dirname, 'src/renderer')
      }
    },
    plugins: [react()],
    build: {
      sourcemap: true,
      outDir: 'dist/renderer'
    }
  }
});