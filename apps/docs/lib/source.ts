import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const exampleSource = (slug: string, key: string) =>
  readFile(join(process.cwd(), 'examples', slug, `${key}.tsx`), 'utf8');

/** The names the examples import from the React package. */
export const importedNames = (sources: string[]) =>
  [
    ...new Set(
      sources.flatMap(
        (s) =>
          s
            .match(/import \{([^}]*)\} from '@jiumaru-ui\/react'/)?.[1]
            .replace(/type \w+/g, '')
            .match(/\w+/g) ?? [],
      ),
    ),
  ].sort();
