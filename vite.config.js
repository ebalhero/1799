import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function githubPagesRootSyncPlugin() {
  return {
    name: 'github-pages-root-sync',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        // Ensure Vite dev and build always compile from /src/main.jsx
        if (html.includes('./assets/app.js')) {
          return html
            .replace(/<link rel="stylesheet"[^>]*href="\.\/assets\/app\.css"[^>]*>\s*/g, '')
            .replace(
              /<script type="module"[^>]*src="\.\/assets\/app\.js"[^>]*><\/script>/g,
              '<script type="module" src="/src/main.jsx"></script>'
            );
        }
        return html;
      },
    },
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const rootAssetsDir = path.resolve(__dirname, 'assets');
      const distAssetsDir = path.resolve(distDir, 'assets');
      if (fs.existsSync(distAssetsDir)) {
        fs.mkdirSync(rootAssetsDir, { recursive: true });
        for (const f of fs.readdirSync(distAssetsDir)) {
          fs.copyFileSync(path.join(distAssetsDir, f), path.join(rootAssetsDir, f));
        }
      }
      const distIndex = path.resolve(distDir, 'index.html');
      if (fs.existsSync(distIndex)) {
        fs.copyFileSync(distIndex, path.resolve(__dirname, 'index.html'));
      }
      const srcSg = path.resolve(__dirname, 'public/images/sg');
      const dstSg = path.resolve(__dirname, 'images/sg');
      if (fs.existsSync(srcSg)) {
        fs.mkdirSync(dstSg, { recursive: true });
        for (const f of fs.readdirSync(srcSg)) {
          fs.copyFileSync(path.join(srcSg, f), path.join(dstSg, f));
        }
      }
      const srcMy = path.resolve(__dirname, 'public/images/my');
      const dstMy = path.resolve(__dirname, 'images/my');
      if (fs.existsSync(srcMy)) {
        fs.mkdirSync(dstMy, { recursive: true });
        for (const f of fs.readdirSync(srcMy)) {
          fs.copyFileSync(path.join(srcMy, f), path.join(dstMy, f));
        }
      }
      const srcSg1999 = path.resolve(__dirname, 'public/images/sg1999');
      const dstSg1999 = path.resolve(__dirname, 'images/sg1999');
      if (fs.existsSync(srcSg1999)) {
        fs.mkdirSync(dstSg1999, { recursive: true });
        for (const f of fs.readdirSync(srcSg1999)) {
          fs.copyFileSync(path.join(srcSg1999, f), path.join(dstSg1999, f));
        }
      }
      const srcSg2499 = path.resolve(__dirname, 'public/images/sg2499');
      const dstSg2499 = path.resolve(__dirname, 'images/sg2499');
      if (fs.existsSync(srcSg2499)) {
        fs.mkdirSync(dstSg2499, { recursive: true });
        for (const f of fs.readdirSync(srcSg2499)) {
          fs.copyFileSync(path.join(srcSg2499, f), path.join(dstSg2499, f));
        }
      }
      const srcP3999 = path.resolve(__dirname, 'public/images/p3999');
      const dstP3999 = path.resolve(__dirname, 'images/p3999');
      if (fs.existsSync(srcP3999)) {
        fs.mkdirSync(dstP3999, { recursive: true });
        for (const f of fs.readdirSync(srcP3999)) {
          fs.copyFileSync(path.join(srcP3999, f), path.join(dstP3999, f));
        }
      }
      const srcP3999v2 = path.resolve(__dirname, 'public/images/p3999_v2');
      const dstP3999v2 = path.resolve(__dirname, 'images/p3999_v2');
      if (fs.existsSync(srcP3999v2)) {
        fs.mkdirSync(dstP3999v2, { recursive: true });
        for (const f of fs.readdirSync(srcP3999v2)) {
          fs.copyFileSync(path.join(srcP3999v2, f), path.join(dstP3999v2, f));
        }
      }
      const srcPreweds = path.resolve(__dirname, 'public/images/preweds');
      const dstPreweds = path.resolve(__dirname, 'images/preweds');
      if (fs.existsSync(srcPreweds)) {
        fs.mkdirSync(dstPreweds, { recursive: true });
        for (const f of fs.readdirSync(srcPreweds)) {
          fs.copyFileSync(path.join(srcPreweds, f), path.join(dstPreweds, f));
        }
      }
      const srcVideos = path.resolve(__dirname, 'public/videos');
      const dstVideos = path.resolve(__dirname, 'videos');
      if (fs.existsSync(srcVideos)) {
        fs.mkdirSync(dstVideos, { recursive: true });
        for (const f of fs.readdirSync(srcVideos)) {
          fs.copyFileSync(path.join(srcVideos, f), path.join(dstVideos, f));
        }
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [githubPagesRootSyncPlugin(), react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        entryFileNames: 'assets/app.js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'assets/app.css';
          }
          return 'assets/[name][extname]';
        },
      },
    },
  },
});
