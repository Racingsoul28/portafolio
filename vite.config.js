import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const pagina = (nombre) => resolve(import.meta.dirname, `${nombre}.html`)

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Rutas relativas para que funcione en GitHub Pages (racingsoul28.github.io/portafolio-virtual/)
  base: './',
  build: {
    rolldownOptions: {
      input: {
        index: pagina('index'),
        resume: pagina('resume'),
        projects: pagina('projects'),
        contact: pagina('contact'),
      },
    },
  },
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
})
