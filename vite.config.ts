import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const MATERIALS_DIR = path.resolve(__dirname, '..', '05_materials');

function getContentType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.pdf') return 'application/pdf';
  if (ext === '.wav') return 'audio/wav';
  if (ext === '.mp3') return 'audio/mpeg';
  if (ext === '.m4a') return 'audio/mp4';
  if (ext === '.ogg') return 'audio/ogg';
  if (ext === '.json') return 'application/json; charset=utf-8';
  return 'application/octet-stream';
}

function createMaterialsMiddleware() {
  return (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    if (!req.url) return next();

    let rawPath: string;
    try {
      rawPath = decodeURIComponent(req.url.split('?')[0]);
    } catch {
      res.statusCode = 400;
      res.end('Bad Request: malformed URI');
      return;
    }

    // List files in 05_materials (helper endpoint)
    if (rawPath === '/__index.json') {
      try {
        const listRecursive = (dir: string, prefix = ''): string[] => {
          if (!fs.existsSync(dir)) return [];
          const entries = fs.readdirSync(dir, { withFileTypes: true });
          const files: string[] = [];
          for (const e of entries) {
            const rel = prefix ? `${prefix}/${e.name}` : e.name;
            if (e.isDirectory()) {
              files.push(...listRecursive(path.join(dir, e.name), rel));
            } else {
              files.push(rel);
            }
          }
          return files;
        };
        const files = listRecursive(MATERIALS_DIR);
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ files }));
        return;
      } catch {
        res.statusCode = 500;
        res.end(JSON.stringify({ files: [] }));
        return;
      }
    }

    const safeRel = rawPath.replace(/^\/+/, '');
    const fullPath = path.resolve(MATERIALS_DIR, safeRel);
    const isInsideMaterials =
      fullPath === MATERIALS_DIR || fullPath.startsWith(MATERIALS_DIR + path.sep);

    if (!isInsideMaterials) {
      res.statusCode = 403;
      res.end('Forbidden');
      return;
    }

    if (!fs.existsSync(fullPath)) {
      return next();
    }

    const stat = fs.statSync(fullPath);
    if (!stat.isFile()) return next();

    const contentType = getContentType(fullPath);
    const range = req.headers.range;

    if (range) {
      const match = /^bytes=(\d*)-(\d*)$/i.exec(range.trim());
      if (!match || (!match[1] && !match[2]) || stat.size === 0) {
        res.statusCode = 416;
        res.setHeader('Content-Range', `bytes */${stat.size}`);
        res.end();
        return;
      }

      let start: number;
      let end: number;

      if (!match[1] && match[2]) {
        // Suffix byte range: bytes=-N
        const suffixLength = parseInt(match[2], 10);
        if (!Number.isFinite(suffixLength) || suffixLength <= 0) {
          res.statusCode = 416;
          res.setHeader('Content-Range', `bytes */${stat.size}`);
          res.end();
          return;
        }
        start = Math.max(0, stat.size - suffixLength);
        end = stat.size - 1;
      } else {
        // Bounded (bytes=N-M) or open-ended (bytes=N-)
        start = parseInt(match[1], 10);
        end = match[2]
          ? Math.min(stat.size - 1, parseInt(match[2], 10))
          : stat.size - 1;
      }

      if (
        !Number.isFinite(start) ||
        !Number.isFinite(end) ||
        start < 0 ||
        start >= stat.size ||
        end < start
      ) {
        res.statusCode = 416;
        res.setHeader('Content-Range', `bytes */${stat.size}`);
        res.end();
        return;
      }

      const chunkSize = end - start + 1;
      res.statusCode = 206;
      res.setHeader('Content-Range', `bytes ${start}-${end}/${stat.size}`);
      res.setHeader('Accept-Ranges', 'bytes');
      res.setHeader('Content-Length', chunkSize);
      res.setHeader('Content-Type', contentType);
      fs.createReadStream(fullPath, { start, end }).pipe(res);
      return;
    }

    res.statusCode = 200;
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Content-Length', stat.size);
    res.setHeader('Content-Type', contentType);
    fs.createReadStream(fullPath).pipe(res);
  };
}

function listMaterialsRecursive(dir: string, prefix = ''): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const e of entries) {
    const rel = prefix ? `${prefix}/${e.name}` : e.name;
    if (e.isDirectory()) {
      files.push(...listMaterialsRecursive(path.join(dir, e.name), rel));
    } else if (/\.(pdf|wav|mp3|m4a|ogg)$/i.test(e.name)) {
      files.push(rel);
    }
  }
  return files;
}

/**
 * Local dev + preview plugin that streams files from d:\Learn TOEIC\05_materials
 * (with hardened path-traversal protection and RFC-compliant HTTP Range support),
 * and bundles them into dist/local-materials during production build when available.
 */
function localMaterialsPlugin(): Plugin {
  return {
    name: 'local-materials-stream',
    configureServer(server) {
      server.middlewares.use('/local-materials', createMaterialsMiddleware());
    },
    configurePreviewServer(server) {
      server.middlewares.use('/local-materials', createMaterialsMiddleware());
    },
    closeBundle() {
      const distMaterialsDir = path.resolve(__dirname, 'dist', 'local-materials');
      const distIndexPath = path.join(distMaterialsDir, '__index.json');
      if (fs.existsSync(distIndexPath)) {
        return;
      }
      if (!fs.existsSync(MATERIALS_DIR)) {
        return;
      }
      const files = listMaterialsRecursive(MATERIALS_DIR);
      if (files.length === 0) return;

      fs.mkdirSync(distMaterialsDir, { recursive: true });
      for (const rel of files) {
        const srcPath = path.join(MATERIALS_DIR, rel);
        const destPath = path.join(distMaterialsDir, rel);
        fs.mkdirSync(path.dirname(destPath), { recursive: true });
        fs.copyFileSync(srcPath, destPath);
      }
      fs.writeFileSync(distIndexPath, JSON.stringify({ files }, null, 2), 'utf8');
    },
  };
}

export default defineConfig({
  plugins: [react(), localMaterialsPlugin()],
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replace(/\\/g, '/');
          if (
            normalized.includes('/node_modules/react/') ||
            normalized.includes('/node_modules/react-dom/')
          ) {
            return 'vendor-react';
          }
          if (
            normalized.includes('/src/data/vocabBank') ||
            normalized.includes('/src/data/vocabCatalog') ||
            normalized.includes('/src/data/vocabVisual')
          ) {
            return 'vocab-bank';
          }
          if (normalized.includes('/src/data/tests/test1/')) return 'test1';
          if (normalized.includes('/src/data/tests/test2/')) return 'test2';
          if (normalized.includes('/src/data/tests/test3/')) return 'test3';
          if (normalized.includes('/src/data/tests/test4/')) return 'test4';
          return undefined;
        },
      },
    },
  },
});
