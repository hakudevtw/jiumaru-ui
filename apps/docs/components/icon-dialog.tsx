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
} from '@tegaki-ui/react';
import type { FunctionComponent, ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { Strings } from '../lib/i18n';

export const jsxOf = (Icon: FunctionComponent) => renderToStaticMarkup(<Icon />);
export const svgOf = (Icon: FunctionComponent) =>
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
  onCopy: (text: string, what: string) => void;
  status: string;
  weights: ReactNode;
  t: Strings;
};

export function IconDialog({ icon, onClose, onCopy, status, weights, t }: Props) {
  const code = (label: string, text: string) => (
    <div className="code">
      <pre>{text}</pre>
      <Button size="sm" aria-label={`${t.copy} ${label}`} onClick={() => onCopy(text, label)}>
        {t.copy}
      </Button>
    </div>
  );

  return (
    <Dialog open={icon !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="icon-dialog" closeLabel={t.close}>
        {icon && (
          <>
            <DialogTitle>{icon.name}</DialogTitle>
            <div className="icon-dialog__columns">
              <div className="side">
                <div className="preview">
                  <icon.Icon />
                </div>
                {weights}
              </div>
              <div className="main">
                <div className="row">
                  <Button onClick={() => onCopy(svgOf(icon.Icon), 'SVG')}>Copy SVG</Button>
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
                    {code('import', `import { ${icon.component} } from '${icon.path}';`)}
                    {code(t.usage, `<${icon.component} />`)}
                  </TabsContent>
                  <TabsContent value="svg" className="code-panel">
                    {code('SVG', svgOf(icon.Icon))}
                  </TabsContent>
                  <TabsContent value="jsx" className="code-panel">
                    {code('JSX', jsxOf(icon.Icon))}
                  </TabsContent>
                </Tabs>
                <p role="status" className="status">
                  {status}
                </p>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
