import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const exampleSource = (slug: string, key: string) =>
  readFile(join(process.cwd(), 'examples', slug, `${key}.tsx`), 'utf8');

/** The names the examples import from one of the packages. */
export const importedNames = (sources: string[], pkg: 'react' | 'chart') =>
  [
    ...new Set(
      sources.flatMap(
        (s) =>
          s
            .match(new RegExp(`import \\{([^}]*)\\} from '@jiumaru-ui/${pkg}'`))?.[1]
            .replace(/type \w+/g, '')
            .match(/\w+/g) ?? [],
      ),
    ),
  ].sort();
