import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// VITE_BASE solo hace falta si la web se publica en una subcarpeta
// (por ejemplo GitHub Pages: VITE_BASE=/Prueba-DIMA/ npm run build).
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
});
