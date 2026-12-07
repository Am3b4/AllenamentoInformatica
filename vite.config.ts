/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import { pwaServiceWorkerPlugin } from './scripts/pwa-sw-plugin.mjs';

export default defineConfig({
  base: '/AllenamentoInformatica/',
  plugins: [preact(), pwaServiceWorkerPlugin('inf-hub')],
  build: { target: 'es2022' },
  test: {
    include: ['src/**/*.test.ts', 'scripts/**/*.test.mjs'],
    environment: 'node',
  },
});
