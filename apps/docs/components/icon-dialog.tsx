'use client';
import { Dialog } from '@base-ui/react/dialog';
import { Tabs } from '@base-ui/react/tabs';
import { XIcon } from '@tegaki-ui/icons';
import type { FunctionComponent, ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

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
};

export function IconDialog({ icon, onClose, onCopy, status, weights }: Props) {
  const code = (label: string, text: string) => (
    <div className="code">
      <pre>{text}</pre>
      <button type="button" aria-label={`複製${label}`} onClick={() => onCopy(text, label)}>
        複製
      </button>
    </div>
  );

  return (
    <Dialog.Root open={icon !== null} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Backdrop className="backdrop" />
        <Dialog.Popup className="dialog">
          {icon && (
            <>
              <Dialog.Title>{icon.name}</Dialog.Title>
              <Dialog.Close className="close" aria-label="關閉">
                <XIcon />
              </Dialog.Close>
              <div className="side">
                <div className="preview">
                  <icon.Icon />
                </div>
                {weights}
              </div>
              <div className="main">
                <div className="row">
                  <button
                    type="button"
                    className="action"
                    onClick={() => onCopy(svgOf(icon.Icon), ' SVG')}
                  >
                    Copy SVG
                  </button>
                  <button
                    type="button"
                    className="action"
                    onClick={() => download(icon.name, svgOf(icon.Icon))}
                  >
                    下載 SVG
                  </button>
                </div>
                <Tabs.Root defaultValue="react">
                  <Tabs.List className="code-tabs">
                    <Tabs.Tab value="react">React</Tabs.Tab>
                    <Tabs.Tab value="svg">SVG</Tabs.Tab>
                    <Tabs.Tab value="jsx">JSX</Tabs.Tab>
                  </Tabs.List>
                  <Tabs.Panel value="react">
                    {code(' import', `import { ${icon.component} } from '${icon.path}';`)}
                    {code('用法', `<${icon.component} />`)}
                  </Tabs.Panel>
                  <Tabs.Panel value="svg">{code(' SVG', svgOf(icon.Icon))}</Tabs.Panel>
                  <Tabs.Panel value="jsx">{code(' JSX', jsxOf(icon.Icon))}</Tabs.Panel>
                </Tabs.Root>
                <p role="status" className="status">
                  {status}
                </p>
              </div>
            </>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
