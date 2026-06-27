import { defineConfig } from 'vite'
import elmPlugin from 'vite-plugin-elm'
import { VitePWA } from 'vite-plugin-pwa'

// GitHub Pages project page. If the host ever changes (custom domain / user page),
// flip BASE to '/' and update scope/start_url below to match.
const BASE = '/warpcards/'

export default defineConfig(({ mode }) => ({
  base: BASE,
  plugins: [
    elmPlugin({ optimize: mode === 'production' }),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/*.png'],
      manifest: {
        name: 'Warpcards',
        short_name: 'Warpcards',
        description: 'A HyperCard homage — paint and program on cards. Offline-first.',
        start_url: BASE,
        scope: BASE,
        display: 'standalone',
        orientation: 'any',
        background_color: '#808080',
        theme_color: '#808080',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'icons/icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      // Offline-only: precache the whole app shell so it loads with no network.
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,ico,webmanifest}'],
      },
    }),
  ],
}))
