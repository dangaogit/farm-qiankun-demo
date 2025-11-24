import { defineConfig } from '@farmfe/core';

export default defineConfig({
  server: {
    cors: true,
    port: 8000,
    hmr: {
      host: 'localhost',
      port: 8001,
      protocol: 'ws'
    },
  },
});
