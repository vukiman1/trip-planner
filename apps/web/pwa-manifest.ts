import type { ManifestOptions } from 'vite-plugin-pwa'

const CANVAS_COLOR = '#e9ebef'

export const pwaManifest: Partial<ManifestOptions> = {
  name: 'Chuyến đi',
  short_name: 'Chuyến đi',
  description: 'Lên kế hoạch và theo dõi chi tiêu cho các chuyến đi',
  lang: 'vi',
  theme_color: CANVAS_COLOR,
  background_color: CANVAS_COLOR,
  display: 'standalone',
  id: '/',
  start_url: '/',
  icons: [
    { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}
