import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './', // caminhos relativos: funciona em domínio próprio, subpasta ou Vercel/Netlify
  build: {
    target: 'es2019',
    rollupOptions: {
      output: {
        manualChunks: { vendor: ['react', 'react-dom'], motion: ['framer-motion'] },
      },
    },
  },
});
