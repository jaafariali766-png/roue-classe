import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { viteSingleFile } from 'vite-plugin-singlefile';

export default defineConfig(({ mode }) => {
  // mode "single": one self-contained HTML file that opens by double-click (no PWA).
  const single = mode === 'single';
  return {
    base: './', // works on GitHub Pages sub-paths and on Vercel alike
    plugins: [
      react(),
      tailwindcss(),
      single
        ? viteSingleFile()
        : VitePWA({
            registerType: 'autoUpdate',
            includeAssets: ['icon.svg', 'apple-touch-icon.png'],
            manifest: {
              name: 'ROUE CLASSE | عجلة القسم',
              short_name: 'عجلة القسم',
              description: 'عجلة دوارة لاختيار المتعلمين عشوائياً',
              lang: 'ar',
              dir: 'rtl',
              start_url: '.',
              scope: '.',
              display: 'standalone',
              theme_color: '#1e1b4b',
              background_color: '#1e1b4b',
              icons: [
                { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
                { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
                { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
              ],
            },
            workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff2}'] },
          }),
    ],
    build: {
      outDir: single ? 'dist-single' : 'dist',
      chunkSizeWarningLimit: 1500,
      copyPublicDir: !single,
    },
    test: { include: ['tests/**/*.test.ts'] },
  };
});
