import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import documentUpload from './plugins/documentUpload.js';

export default defineConfig({
  plugins: [react(), documentUpload()],
  build: {
    rolldownOptions: {
      // Nama tanpa spasi supaya alamat dokumen aman di semua hosting
      output: { assetFileNames: 'assets/[hash][extname]' },
    },
  },
});
