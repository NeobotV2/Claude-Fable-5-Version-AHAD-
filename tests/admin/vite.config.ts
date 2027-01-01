import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';

const root = path.resolve(__dirname, '../..');

/** Die echte Website, nur mit einem Ersatz für Firebase: für die Browsertests des internen Bereichs. */
export default defineConfig({
  root,
  define: { __BUILD_YEAR__: JSON.stringify(2026) },
  plugins: [react(), tailwindcss()],
  resolve: {
    // Reihenfolge zählt: Der genauere Eintrag muss zuerst kommen.
    alias: [
      { find: '@/firebase', replacement: path.join(root, 'tests/admin/firebase-double.ts') },
      { find: '@', replacement: path.join(root, 'src') },
    ],
  },
  build: { outDir: path.join(root, 'node_modules/.cache/admin-test'), emptyOutDir: true },
});
