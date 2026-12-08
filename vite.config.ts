import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import basicSsl from '@vitejs/plugin-basic-ssl';

import { VitePWA } from 'vite-plugin-pwa';
import { nodePolyfills } from 'vite-plugin-node-polyfills';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


import type { UserConfig, ConfigEnv } from 'vite';

export default defineConfig(({ mode }: ConfigEnv): UserConfig => {
  const env = loadEnv(mode, '.', '');
  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
      open: true,
      watch: {
        ignored: ['**/rollup/**', '**/rollup/test/**', '**/*.mp3'],
      },
      fs: {
        deny: ['rollup'],
      },
    },
    plugins: [
      basicSsl(),
      react(),
      nodePolyfills({
        include: ['buffer', 'process', 'crypto', 'stream', 'util', 'events', 'vm'],
        globals: {
          Buffer: true,
          global: true,
          process: true,
        },
      }),
      tailwindcss(),

      VitePWA({
        strategies: 'generateSW',
        registerType: 'autoUpdate',
        devOptions: {
          enabled: false,
        },
        includeAssets: [
          // Critical UI icons & logos precached for offline shell
          'assets/slaptz.webp',
          'assets/Gallery/gipslogo.webp',
          'assets/Gallery/aisologo.webp',
          'public/assets/bus.webp',
          'assets/Gallery/City Guide/GradTuzla-1.webp',
          'assets/Gallery/City Guide/GradTuzla-2.webp',
          'assets/BCC.webp',
          'assets/Gallery/Accommodation/mellain.webp',
          'assets/Questcard.webp',
          'assets/Gallery/QuestQRLocations/mapa.webp',
          'assets/Gallery/QuestQRLocations/jelo.webp',
          'assets/panonikalogo.webp',
          'assets/icons/TuzlaTourAppLogo192x192.webp',
          'assets/icons/TuzlaTourAppLogo512x512.webp',

          'assets/Gallery/QuestQRLocations/wizzurl.webp',
          'assets/Gallery/QuestQRLocations/tztzlogo.webp',
          'assets/Gallery/QuestQRLocations/airbnbng.webp',
          'assets/Gallery/QuestQRLocations/Zastava_tuzle.webp',
          'assets/bluesky.svg',
          'assets/x.svg',
          'favicon.ico',
          'assets/PannonicaEN.webp',
          'assets/PannonicaBA.webp',
          'assets/HistoryBA',
          'assets/HistoryBA2',
          'assets/HistoryEN',
          'assets/HistoryEN2',
          'resources/TuzlaTourAppLogo96x96.webp',
          'resources/TuzlaTourGuideIcon192x192.webp',
          'resources/TuzlaTourGuideIcon512x512.webp',
          'maps/sprite.json',
          'maps/sprite.png',
          'maps/sprite@2x.json',
          'maps/sprite@2x.png',
          'maps/poi.geojson',
          'maps/offline-style.json',
          'maps/offline-vector-style.json',
          'maps/tour-data.geojson',
        ],
        manifest: {
          name: 'Tuzla Tour Guide',
          short_name: 'Tuzla Guide',
          description: 'Explore Tuzla with interactive maps, quests, and local history.',
          theme_color: '#1e40af',
          background_color: '#000000',
          display: 'standalone',
          orientation: 'portrait',
          scope: '/',
          start_url: '/',
          icons: [
            {
              src: '/resources/TuzlaTourGuideIcon192x192.webp',
              sizes: '192x192',
              type: 'image/webp'
            },
            {
              src: '/resources/TuzlaTourGuideIcon512x512.webp',
              sizes: '512x512',
              type: 'image/webp'
            },
            {
              src: '/resources/TuzlaTourGuideIcon512x512.webp',
              sizes: '512x512',
              type: 'image/webp',
              purpose: 'any'
            },
            {
              src: '/resources/TuzlaTourGuideIcon512x512.webp',
              sizes: '512x512',
              type: 'image/webp',
              purpose: 'maskable'
            }
          ]
        },
        workbox: {
          // Precache the app shell: all built JS/CSS/HTML + icons
          skipWaiting: true,
          clientsClaim: true,
          globPatterns: mode === 'development' ? [] : [
            '**/*.{js,css,html,ico,svg}',
            // Bosnian City Guide pages only; English guide pages are cached on first use.
            'assets/Gallery/City Guide/GradTuzla-*.webp',
            // History illustrations are available in all four app languages.
            'assets/History*.webp',
            // Only the Bosnian Pannonica panel is part of the initial offline package.
            'assets/PannonicaBA.webp',
            // Illustrated quest map shown from the landing/quest flow.
            'assets/QuestMap3.webp',
            // History narration in all languages.
            'audio/History*.mp3',
            // POI narration: Bosnian and English are the primary offline languages.
            'audio/pois/bs/*.mp3',
            'audio/pois/en/*.mp3',
          ],
          globIgnores: ['**/node_modules/**/*', 'sw.js', 'workbox-*.js', 'maps/tiles/**/*', 'assets/*.html', '**/tour-tts-backend/**', '**/QuestQR/**'],
          maximumFileSizeToCacheInBytes: 6 * 1024 * 1024, // 6MB limit for precached shell files
          cleanupOutdatedCaches: true,
          // SPA navigation fallback — serves index.html for all navigation requests when offline
          navigateFallback: 'index.html',
          navigateFallbackDenylist: [/^\/api\//, /^\/manifest\.json$/],
          runtimeCaching: [
            // Three.js used by the standalone Kulin Ban keepsake page
            {
              urlPattern: /^https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/three\.js\/r128\/three\.min\.js$/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'threejs-library',
                expiration: {
                  maxEntries: 1,
                  maxAgeSeconds: 365 * 24 * 60 * 60,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            // 1. Google Fonts stylesheets (lightweight, changes rarely)
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'google-fonts-stylesheets',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 365 * 24 * 60 * 60, // 1 year
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            // 2. Google Fonts webfont files (large, immutable per URL)
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-webfonts',
                expiration: {
                  maxEntries: 30,
                  maxAgeSeconds: 365 * 24 * 60 * 60, // 1 year
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            // Audio not precached (City Guide tracks and German POI narration) is cached after first playback.
            {
              urlPattern: /\/audio\/.*\.mp3(?:\?.*)?$/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'audio-lazy-cache',
                rangeRequests: true,
                expiration: {
                  maxEntries: 40,
                  maxAgeSeconds: 90 * 24 * 60 * 60,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            // 3. Landing page & gallery images — CacheFirst for speed
            {
              urlPattern: /\/assets\/.*\.(?:png|jpg|jpeg|webp|gif|svg)$/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'landing-images-cache',
                expiration: {
                  maxEntries: 200,
                  maxAgeSeconds: 30 * 24 * 60 * 60, // 30 days
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            // 4. All other images (e.g. from CDN or external)
            {
              urlPattern: /\.(?:png|jpg|jpeg|svg|webp|gif)$/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'images-cache',
                expiration: {
                  maxEntries: 120,
                  maxAgeSeconds: 30 * 24 * 60 * 60, // 30 days
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            // 5. Video files — NetworkOnly (load only when online, don't bloat cache)
            {
              urlPattern: /\.mp4(?:\?.*)?$/i,
              handler: 'NetworkOnly',
            },
            // 6. Map tiles — CacheFirst for fast map loads
            {
              urlPattern: /^https:\/\/.*\.(?:tile|tiles)\..*\/\d+\/\d+\/\d+/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'map-tiles-cache',
                expiration: {
                  maxEntries: 500,
                  maxAgeSeconds: 14 * 24 * 60 * 60, // 14 days
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            // 7. GeoJSON / static data files
            {
              urlPattern: /\.(?:json|geojson)$/i,
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'data-cache',
                expiration: {
                  maxEntries: 30,
                  maxAgeSeconds: 7 * 24 * 60 * 60, // 7 days
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
      })
    ],
    define: {
      'process.env.API_KEY': JSON.stringify(env.VITE_GEMINI_API_KEY || env.GEMINI_API_KEY),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.VITE_GEMINI_API_KEY || env.GEMINI_API_KEY),
      'process.env.VITE_GEMINI_API_KEY': JSON.stringify(env.VITE_GEMINI_API_KEY || env.GEMINI_API_KEY),
      'import.meta.env.VITE_SUPABASE_URL': JSON.stringify(env.VITE_SUPABASE_URL || 'https://czfoblgsqrrccoibboca.supabase.co'),
      'import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY': JSON.stringify(env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_oM8ZtbnmFB8OF_MBjCoC-g_Sw_JZszA'),
      'import.meta.env.VITE_SUPABASE_PROJECT_ID': JSON.stringify(env.VITE_SUPABASE_PROJECT_ID || 'czfoblgsqrrccoibboca'),
    },
    build: {
      rollupOptions: {
        onwarn(warning, defaultHandler) {
          if (
            warning.code === 'INVALID_ANNOTATION' &&
            warning.message.includes('Rollup cannot interpret due to the position of the comment')
          ) {
            return;
          }
          defaultHandler(warning);
        },
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('react') || id.includes('react-dom') || id.includes('react-router-dom')) {
                return 'vendor-react';
              }
              if (id.includes('maplibre-gl')) {
                return 'vendor-map';
              }
              if (id.includes('html5-qrcode')) {
                return 'vendor-qr';
              }
            }
          }
        },
      },
      chunkSizeWarningLimit: 2000,
    },
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'framer-motion',
        'lucide-react',
        'maplibre-gl',
        'html5-qrcode',
        '@tanstack/react-query',
      ],
      exclude: ['rollup', 'vite-plugin-node-polyfills'],
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
  };
});
