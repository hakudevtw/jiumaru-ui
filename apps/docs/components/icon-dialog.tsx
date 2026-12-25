'use client';
import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@jiumaru-ui/react';
import { useRef, useState, type FunctionComponent, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { copyText } from '../lib/copy';
import type { Strings } from '../lib/i18n';
import { CodeBlock } from './code-block';

const jsxOf = (Icon: FunctionComponent) => renderToStaticMarkup(<Icon />);
const svgOf = (Icon: FunctionComponent) =>
  jsxOf(Icon).replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');

function download(name: string, svg: string) {
  // a standalone file has no font-size to follow, so give it a real size
  const file = svg.replace('width="1em" height="1em"', 'width="24" height="24"');
  const url = URL.createObjectURL(new Blob([file], { type: 'image/svg+xml' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `${name}.svg`;
  link.click();
  URL.revokeObjectURL(url);
}

type Props = {
  icon: { name: string; component: string; path: string; Icon: FunctionComponent } | null;
  onClose: () => void;
  weights: ReactNode;
  t: Strings;
};

export function IconDialog({ icon, onClose, weights, t }: Props) {
  const title = useRef<HTMLHeadingElement>(null);
  // the icon whose SVG was just copied, so the button can say it
  const [copied, setCopied] = useState('');
  const code = (label: string, text: string) => (
    <CodeBlock code={text} label={label} copy={t.copy} copied={t.copied} />
  );

  return (
    <Dialog open={icon !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="icon-dialog" closeLabel={t.close}>
        {icon && (
          <>
            <DialogTitle ref={title}>{icon.name}</DialogTitle>
            <div className="icon-dialog__columns">
              <div className="side">
                <div className="sk-card preview">
                  <icon.Icon />
                </div>
                {weights}
              </div>
              <div className="main">
                <div className="row">
                  <Button
                    onClick={async () => {
                      if (!title.current || !(await copyText(svgOf(icon.Icon), title.current)))
                        return;
                      setCopied(icon.name);
                      setTimeout(() => setCopied(''), 1500);
                    }}
                  >
                    {copied === icon.name ? t.copied : 'Copy SVG'}
                  </Button>
                  <Button onClick={() => download(icon.name, svgOf(icon.Icon))}>
                    {t.download}
                  </Button>
                </div>
                <Tabs defaultValue="react">
                  <TabsList>
                    <TabsTrigger value="react">React</TabsTrigger>
                    <TabsTrigger value="svg">SVG</TabsTrigger>
                    <TabsTrigger value="jsx">JSX</TabsTrigger>
                  </TabsList>
                  <TabsContent value="react" className="code-panel">
                    <div className="code-scroll">
                      {code('import', `import { ${icon.component} } from '${icon.path}';`)}
                      {code(t.usage, `<${icon.component} />`)}
                    </div>
                  </TabsContent>
                  <TabsContent value="svg" className="code-panel">
                    <div className="code-scroll">{code('svg', svgOf(icon.Icon))}</div>
                  </TabsContent>
                  <TabsContent value="jsx" className="code-panel">
                    <div className="code-scroll">{code('jsx', jsxOf(icon.Icon))}</div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
