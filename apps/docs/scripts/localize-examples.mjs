// Writes examples/<slug>/basic.<lang>.tsx (and all of the charts' and the carousel's banner) from the
// English file and lib/demo-words.json, so the
// preview and the code shown under it speak the reader's language. Run after editing either:
//   node apps/docs/scripts/localize-examples.mjs && pnpm exec vp check --fix
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = fileURLToPath(new URL('..', import.meta.url));
const words = JSON.parse(readFileSync(`${root}lib/demo-words.json`, 'utf8'));
const playgrounds = readFileSync(`${root}lib/playgrounds.ts`, 'utf8');

const names = readdirSync(`${root}examples`).map((slug) => [slug, 'basic']);
const others = {
  carousel: ['banner'],
  'bar-chart': [
    'bar-stacked',
    'bar-horizontal',
    'bar-target',
    'bar-values',
    'bar-highlight',
    'fills',
    'bar-colors',
    'bar-mirrored',
    'bar-table',
  ],
  'line-chart': ['one-line', 'line-names', 'line-target', 'gap', 'line-colors', 'line-limits'],
  'area-chart': ['area-stacked', 'area-target'],
  heatmap: ['heatmap-key'],
  sparkline: ['sparkline-table'],
  'scatter-chart': ['scatter-groups', 'scatter-colors'],
  'pie-chart': ['pie-inside', 'pie-values', 'pie-one'],
  'donut-chart': ['donut-inside', 'donut-colors'],
  'radial-chart': ['radial-text', 'radial-several'],
};
for (const [slug, keys] of Object.entries(others)) names.push(...keys.map((key) => [slug, key]));
for (const [slug, name] of names) {
  // pages with an adjustable preview look the words up as they render
  if (name === 'basic' && playgrounds.includes(`'${slug}'`)) continue;
  const source = readFileSync(`${root}examples/${slug}/${name}.tsx`, 'utf8');
  const file = ts.createSourceFile(`${name}.tsx`, source, ts.ScriptTarget.Latest, true);
  const found = [];
  const visit = (node) => {
    if (ts.isImportDeclaration(node)) return;
    if (ts.isStringLiteral(node) || ts.isJsxText(node)) {
      const raw = node.getText(file);
      const text = node.text.trim();
      if (words[text]) found.push({ node, raw, text });
    }
    ts.forEachChild(node, visit);
  };
  visit(file);
  for (const [i, lang] of ['zh-Hant', 'ja', 'ko'].entries()) {
    let out = source;
    for (const { node, raw, text } of found.toReversed()) {
      const word = words[text][i];
      const next = ts.isJsxText(node)
        ? node.text.replace(text, word)
        : `'${word.replaceAll("'", "\\'")}'`;
      const start = ts.isJsxText(node) ? node.pos : node.end - raw.length;
      out = out.slice(0, start) + next + out.slice(node.end);
    }
    writeFileSync(`${root}examples/${slug}/${name}.${lang}.tsx`, out);
  }
}
