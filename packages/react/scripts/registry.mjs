// A shadcn registry: one JSON per component, chart and the Mermaid diagram, holding its source, the files it imports and their
// CSS (drawings inlined), to be copied into another project, and registry.json listing them so that
// shadcn and its MCP server can search them. The docs build also writes it to
// its public/r/, so the site serves it.
// Run after `pnpm build`, then in that project: npx shadcn add /path/to/dist-registry/button.json
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { CHARTS, COMPONENTS } from '../../../apps/docs/lib/components.ts';

const root = new URL('..', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const out = new URL(process.argv[2] ?? 'dist-registry/', root);
const DIR = 'components/jiumaru';

// the few icons the components use, cut from the icons package, which is not published.
// Every component that needs one ships them all: they share the file, and the last install wins.
const iconSource = read('../icons/src/index.ts');
const createIcon = read('../icons/src/create-icon.ts');
const iconFile = (names) =>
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

// every source file by name, across the three packages. They all land in one folder when
// installed, so two may not share a name.
const PACKAGES = { react: 'src/', chart: '../chart/src/', mermaid: '../mermaid/src/' };
const sources = new Map();
for (const dir of Object.values(PACKAGES)) {
  for (const file of readdirSync(new URL(dir, root))) {
    const name = file.replace(/\.tsx?$/, '');
    if (name === 'index') continue;
    if (sources.has(name)) throw new Error(`two source files called ${name}`);
    sources.set(name, { file, path: dir + file });
  }
}

// which file each name a package exports comes from
const exportsOf = (dir) =>
  new Map(
    [...read(`${dir}index.ts`).matchAll(/export \{([^}]*)\} from '\.\/([\w-]+)'/g)].flatMap(
      ([, names, file]) => names.split(',').map((n) => [n.trim().replace(/^type /, ''), file]),
    ),
  );
const BARRELS = {
  '@jiumaru-ui/react': exportsOf(PACKAGES.react),
  '@jiumaru-ui/chart': exportsOf(PACKAGES.chart),
};

/** Imports of the other packages become imports of the files copied beside this one. */
const local = (code) =>
  code
    .replace(/import \{([^}]*)\} from '(@jiumaru-ui\/(?:react|chart))';/g, (_, names, from) => {
      const byFile = Map.groupBy(
        names
          .split(',')
          .map((n) => n.trim())
          .filter(Boolean),
        (name) => BARRELS[from].get(name.replace(/^type /, '')),
      );
      return [...byFile]
        .map(([file, list]) => {
          if (!file) throw new Error(`${from} does not export ${list}`);
          return `import { ${list.join(', ')} } from './${file}';`;
        })
        .join('\n');
    })
    .replaceAll("'@jiumaru-ui/react/", "'./");

function collect(entry) {
  const files = new Map();
  const dependencies = new Set();
  let usesIcons = false;
  const visit = (name) => {
    const source = sources.get(name);
    if (!source) throw new Error(`no source for ${name}`);
    const { file, path } = source;
    if (files.has(file)) return;
    let code = local(read(path));
    usesIcons ||= code.includes("'@jiumaru-ui/icons'");
    for (const [, dependency] of code.matchAll(
      /(?:from |import\()'(@base-ui\/react|react-day-picker|react-resizable-panels|embla-carousel[\w-]*|d3-scale|@dagrejs\/dagre|mermaid)[^']*'/g,
    ))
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
  if (usesIcons) files.set('icons.ts', icons);
  return { files, dependencies: [...dependencies] };
}

const used = [...sources.values()].flatMap(({ path }) =>
  [...read(path).matchAll(/import \{([^}]*)\} from '@jiumaru-ui\/icons'/g)].flatMap(([, names]) =>
    names.split(',').map((n) => n.trim()),
  ),
);
const icons = iconFile(new Set(used.filter(Boolean)));
// files that only serve other components are not offered on their own
const HELPERS = ['index', 'cx', 'positioner', 'spark', 'arrow', 'close'];
// the components, then the charts and the diagram; the rest of those packages is their insides
const offered = [
  ...readdirSync(new URL(PACKAGES.react, root))
    .map((file) => file.replace(/\.tsx?$/, ''))
    .filter((name) => !HELPERS.includes(name)),
  ...new Set(BARRELS['@jiumaru-ui/chart'].values()),
  'mermaid',
].filter((name) => name !== 'chart');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
// names and one-line descriptions are the docs site's; what it has no page for goes by its name
const pages = new Map([...COMPONENTS, ...CHARTS].map((page) => [page.slug, page]));
pages.set('label', { name: 'Label', text: { en: 'The name of a form control' } });
pages.set('mermaid', { name: 'Mermaid', text: { en: 'Hand-drawn diagrams from Mermaid syntax' } });
const index = [];
for (const name of offered) {
  const { files, dependencies } = collect(name);
  const item = {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name,
    type: 'registry:ui',
    ...(pages.has(name) && {
      title: pages.get(name).name,
      description: pages.get(name).text.en,
    }),
    dependencies,
    ...(dependencies.includes('d3-scale') && { devDependencies: ['@types/d3-scale'] }),
    files: [...files].map(([path, content]) => ({
      path: `${DIR}/${path}`,
      type: 'registry:file',
      target: `${DIR}/${path}`,
      content,
    })),
  };
  writeFileSync(new URL(`${name}.json`, out), JSON.stringify(item));
  // the index lists the same items without their source
  index.push({
    ...item,
    $schema: undefined,
    files: item.files.map(({ path, type, target }) => ({ path, type, target })),
  });
}
writeFileSync(
  new URL('registry.json', out),
  JSON.stringify({
    $schema: 'https://ui.shadcn.com/schema/registry.json',
    name: 'jiumaru-ui',
    homepage: 'https://ui.jiumaru.com',
    items: index,
  }),
);
console.log(`${index.length} components in ${out.pathname}`);
