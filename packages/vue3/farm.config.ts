import { defineConfig, ENV_DEVELOPMENT, UserConfig } from '@farmfe/core';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import { qiankunFarmPlugin } from '@demo/farm-plugin-qiankun';
import path from 'node:path';
import pkg from './package.json';

const isDev = process.env.NODE_ENV === ENV_DEVELOPMENT;

export default defineConfig({
  vitePlugins: [
    vueJsx(), 
    vue(),
  ],
  plugins: [
    qiankunFarmPlugin({ appName: pkg.name, devMode: isDev }),
  ],
  compilation: {
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    output: {
      path: path.resolve(__dirname, './dist'),
      publicPath: 'http://localhost:9000/',
      filename: '[resourceName]-[contentHash].[ext]',
      assetsFilename: '[resourceName]-[contentHash].[ext]',
    },
    treeShaking: true,
    minify: !isDev,
    sourcemap: isDev,
  },
  server: {
    cors: true,
    port: 9000,
    preview: {
      cors: true,
      port: 9000
    },
    hmr: {
      host: 'localhost',
      port: 9001,
      protocol: 'ws'
    },
  },
});
