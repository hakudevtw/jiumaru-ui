// One jiumaru.js (React included, a `jiumaru` global) and one jiumaru.css, for pages with no
// build step. Run after `pnpm build`. Components, charts, icons and their drawings are in it;
// Mermaid is left out, being many times the size of all the rest.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { build } from 'vite';

const root = new URL('..', import.meta.url).pathname;
const entry = `${root}standalone-entry.mjs`;
writeFileSync(
  entry,
  `import * as React from 'react';
import { createRoot } from 'react-dom/client';
import * as ui from './dist/index.mjs';
import * as charts from '../chart/dist/index.mjs';
import * as icons from '@jiumaru-ui/icons';
export default { React, createRoot, h: React.createElement, ...ui, ...charts, icons };
`,
);
try {
  await build({
    root,
    configFile: false,
    logLevel: 'warn',
    define: { 'process.env.NODE_ENV': '"production"' },
    build: {
      outDir: 'dist-standalone',
      lib: { entry, name: 'jiumaru', formats: ['iife'], fileName: () => 'jiumaru.js' },
      rollupOptions: { output: { assetFileNames: 'jiumaru[extname]', exports: 'default' } },
    },
  });
} finally {
  rmSync(entry);
}
for (const file of ['jiumaru.js', 'jiumaru.css']) {
  const code = readFileSync(`${root}dist-standalone/${file}`);
  const kb = (n) => `${Math.round(n / 1024)} KB`;
  console.log(`${file} ${kb(code.length)}, ${kb(gzipSync(code).length)} gzipped`);
}
