import { Tabs, TabsContent, TabsList, TabsTrigger } from '@jiumaru-ui/react';
import { STRINGS, type Lang } from '../lib/i18n';
import { CodeBlock } from './code-block';

const PACKAGES = '@jiumaru-ui/react @jiumaru-ui/icons';
const COMMANDS = [
  ['pnpm', 'pnpm add'],
  ['npm', 'npm install'],
  ['yarn', 'yarn add'],
  ['bun', 'bun add'],
];

/** The install command, one tab per package manager. */
export function InstallCommand({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  return (
    <Tabs defaultValue="pnpm" className="install">
      <TabsList>
        {COMMANDS.map(([name]) => (
          <TabsTrigger key={name} value={name}>
            {name}
          </TabsTrigger>
        ))}
      </TabsList>
      {COMMANDS.map(([name, add]) => (
        <TabsContent key={name} value={name}>
          <CodeBlock code={`${add} ${PACKAGES}`} label="bash" copy={t.copy} copied={t.copied} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
