import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Loopin Flashcards',
        short_name: 'Loopin',
        description: 'Modern Anki alternative for spaced repetition.',
        theme_color: '#0b0f19',
        background_color: '#0b0f19',
        display: 'standalone',
        icons: [
          {
            src: 'https://cdn-icons-png.flaticon.com/512/3592/3592881.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
})
