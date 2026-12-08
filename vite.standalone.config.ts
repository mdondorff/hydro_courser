import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Standalone single-bundle build config for offline file:// mobile distribution.
 * Emits a classic IIFE JS bundle + single CSS file into `.standalone-tmp/` with no VitePWA
 * and no ESM module imports so it runs cleanly when inlined into a standalone HTML file.
 */
export default defineConfig({
  base: './',
  plugins: [react()],
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  build: {
    outDir: '.standalone-tmp',
    emptyOutDir: true,
    cssCodeSplit: false,
    sourcemap: false,
    assetsInlineLimit: 100_000_000,
    rollupOptions: {
      input: 'src/main.tsx',
      output: {
        format: 'iife',
        name: 'HydroQuestApp',
        inlineDynamicImports: true,
        entryFileNames: 'bundle.js',
        assetFileNames: (assetInfo) => {
          const names = assetInfo.names ?? (assetInfo.name ? [assetInfo.name] : []);
          if (names.some((n) => n.endsWith('.css'))) {
            return 'bundle.css';
          }
          return 'assets/[name][extname]';
        },
      },
    },
  },
});
