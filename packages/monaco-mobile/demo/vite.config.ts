import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  base: './',
  cacheDir: '../../node_modules/.vite-monaco-mobile',
  build: { outDir: fileURLToPath(new URL('../../../dist/monaco-mobile', import.meta.url)), emptyOutDir: true },
  server: { fs: { allow: ['../..'] } },
});
