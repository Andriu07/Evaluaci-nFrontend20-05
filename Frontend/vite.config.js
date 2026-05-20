import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // Plugin de Tailwind CSS para integrar estilos de utilidad.

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(), // Activa el soporte React en Vite.
    tailwindcss() // Activa el procesamiento de Tailwind CSS.
  ],
})
