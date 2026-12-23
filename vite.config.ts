import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// User site (vodorod-11.github.io) is served from the domain root.
export default defineConfig({
  base: '/',
  plugins: [react()],
  define: {
    // Shared by the prerender and the client bundle so hydration matches.
    __BUILD_YEAR__: new Date().getFullYear(),
  },
});
