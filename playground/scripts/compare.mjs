// Writes before/after copies of each drawing for public/compare/index.html.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { slim } from './slim.mjs';

for (const f of readdirSync('assets-src')) {
  const src = readFileSync(`assets-src/${f}`, 'utf8').replace(/<metadata>[\s\S]*?<\/metadata>/, '').replace(/\s+xmlns:c2pa="[^"]*"/, '');
  const a = slim(src);
  const fills = [...src.matchAll(/<g [^>]*?fill="(#\w+)"/g)].map((m) => m[1]);
  const name = f.replace('.svg', '');
  writeFileSync(`public/compare/${name}-before.svg`, src);
  writeFileSync(`public/compare/${name}-after.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" width="${a.width / 6}" height="${a.height / 6}" viewBox="0 0 ${a.width} ${a.height}">${a.layers.map((l, i) => `<path fill="${fills[i]}" d="${l.d}"/>`).join('')}</svg>`);
}
