import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies static HTML pages and assets into dist/ so all relative links
      // across the multi-page static site resolve in production builds.
      {
        name: 'copy-static-site-files',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const staticHtmlPages = [
            'index.html',
            'browse.html',
            'search.html',
            'list-service.html',
            'listing-guidelines.html',
            'about.html',
            'contact.html',
            'safety-privacy.html',
          ];
          for (const page of staticHtmlPages) {
            const srcFile = path.resolve(__dirname, page);
            if (fs.existsSync(srcFile)) {
              fs.copyFileSync(srcFile, path.resolve(distDir, page));
            }
          }
          for (const dirName of ['assets', 'categories', 'services']) {
            const srcDir = path.resolve(__dirname, dirName);
            const destDir = path.resolve(distDir, dirName);
            if (fs.existsSync(srcDir)) {
              fs.cpSync(srcDir, destDir, {recursive: true, force: true});
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
