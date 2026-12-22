import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import documentUpload from './plugins/documentUpload.js';

export default defineConfig({
  // Path relatif: hasil build jalan di domain utama maupun subfolder
  base: './',
  plugins: [react(), documentUpload()],
  build: {
    rolldownOptions: {
      // Nama tanpa spasi supaya alamat dokumen aman di semua hosting
      output: { assetFileNames: 'assets/[hash][extname]' },
    },
  },
});
