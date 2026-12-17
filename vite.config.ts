import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react',
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              priority: 100,
            },
            {
              name: 'joyride',
              test: /node_modules[\\/](react-joyride|@floating-ui|@gilbarbara|is-lite|react-innertext|scrollparent|scroll|@fastify)[\\/]/,
              priority: 70,
            },
          ],
        },
      },
    },
  },
})
