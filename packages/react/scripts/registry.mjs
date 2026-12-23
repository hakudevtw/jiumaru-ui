// A shadcn registry: one JSON per component, holding its source, the files it imports and their
// CSS (drawings inlined), to be copied into another project. A local trial: nothing is hosted.
// Run after `pnpm build`, then in that project: npx shadcn add /path/to/dist-registry/button.json
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';

const root = new URL('..', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const out = new URL('dist-registry/', root);
const DIR = 'components/jiumaru';

// the few icons the components use, cut from the icons package, which is not published
const iconSource = read('../icons/src/index.ts');
const createIcon = read('../icons/src/create-icon.ts');
const icons = (names) =>
  [
    createIcon,
    ...[...names]
      .sort((a, b) => a.localeCompare(b))
      .map((name) => {
        const found = iconSource.match(
          new RegExp(`export const ${name} = [^]*?(?=\\nexport const |$)`),
        );
        if (!found) throw new Error(`no icon called ${name}`);
        return found[0].trimEnd();
      }),
  ].join('\n');

function collect(entry) {
  const files = new Map();
  const dependencies = new Set();
  const used = new Set();
  const visit = (name) => {
    const file = ['tsx', 'ts'].map((ext) => `${name}.${ext}`).find((f) => sources.includes(f));
    if (!file) throw new Error(`no source for ${name}`);
    if (files.has(file)) return;
    let code = read(`src/${file}`);
    for (const [, names] of code.matchAll(/import \{([^}]*)\} from '@jiumaru-ui\/icons'/g))
      for (const n of names.split(',')) if (n.trim()) used.add(n.trim());
    for (const [, dependency] of code.matchAll(/from '(@base-ui\/react)[^']*'/g))
      dependencies.add(dependency);
    const css = [...code.matchAll(/'@jiumaru-ui\/core\/([\w-]+\.css)'/g)].map((m) => m[1]);
    code = code
      .replaceAll("'@jiumaru-ui/core/", "'./css/")
      .replaceAll("'@jiumaru-ui/icons'", "'./icons'");
    files.set(file, code);
    for (const sheet of css) files.set(`css/${sheet}`, read(`../core/dist/${sheet}`));
    for (const [, next] of code.matchAll(/from '\.\/([\w-]+)'/g)) if (next !== 'icons') visit(next);
  };
  visit(entry);
  if (used.size) files.set('icons.ts', icons(used));
  return { files, dependencies: [...dependencies] };
}

const sources = readdirSync(new URL('src/', root));
// files that only serve other components are not offered on their own
const HELPERS = ['index', 'cx', 'positioner', 'spark', 'arrow', 'close'];
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
let count = 0;
for (const file of sources) {
  const name = file.replace(/\.tsx?$/, '');
  if (HELPERS.includes(name)) continue;
  const { files, dependencies } = collect(name);
  const item = {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name,
    type: 'registry:ui',
    dependencies,
    files: [...files].map(([path, content]) => ({
      path: `${DIR}/${path}`,
      type: 'registry:file',
      target: `${DIR}/${path}`,
      content,
    })),
  };
  writeFileSync(new URL(`${name}.json`, out), JSON.stringify(item));
  count++;
}
console.log(`${count} components in dist-registry/`);
