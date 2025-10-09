import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import * as path from 'path'
import electron from 'vite-plugin-electron'
import electronRenderer from 'vite-plugin-electron-renderer'
import { resolve } from 'path'
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    electron(
      [
        {
          entry: resolve(__dirname, 'electron/index.js'),
          onstart(options) {
            options.startup()
          },

        }, {
          entry: resolve(__dirname, 'electron/preload.js'),
          onstart(options) {
            options.reload()
          },
        }
      ]
    ),
    // Allow use Node.js API in the Renderer process
    electronRenderer(),
    // Polyfill Node.js global to use Electron 22+ with Vite
  ],
  build: {
    emptyOutDir: false
  }
})
