/* Test only (hidden from the sidebar): the parameters people can set really do something. */
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { expect, waitFor } from 'storybook/test';
import * as ui from '@jiumaru-ui/react';

const meta = { title: 'Params', tags: ['!dev', '!autodocs'] } satisfies Meta;
export default meta;

type Story = StoryObj;
type Rough = 1 | 2 | 3;

/** Renders into its own root, hands over the matching element, then cleans up. */
async function mounted<T>(node: ReactNode, selector: string, read: (el: HTMLElement) => T) {
  const host = document.body.appendChild(document.createElement('div'));
  const root = createRoot(host);
  root.render(node);
  try {
    const el = await waitFor(() => {
      const found = document.querySelector<HTMLElement>(selector);
      if (!found) throw new Error(`nothing matches ${selector}`);
      return found;
    });
    return read(el);
  } finally {
    root.unmount();
    host.remove();
    await waitFor(() => expect(document.querySelector(selector)).toBeNull());
  }
}

/** Which drawings an element and everything in it currently shows. */
const drawing = (el: HTMLElement) =>
  [el, ...el.querySelectorAll('*')]
    .flatMap((node) =>
      ['', '::before', '::after'].map((pseudo) => {
        const style = getComputedStyle(node, pseudo);
        return `${style.maskImage}|${style.display}|${style.visibility}`;
      }),
    )
    .join(';');

const withRough: Record<string, [(rough: Rough) => ReactNode, string]> = {
  accordion: [
    (rough) => (
      <ui.Accordion rough={rough}>
        <ui.AccordionItem>
          <ui.AccordionTrigger>a</ui.AccordionTrigger>
        </ui.AccordionItem>
      </ui.Accordion>
    ),
    '.sk-accordion',
  ],
  alertDialog: [
    (rough) => (
      <ui.AlertDialog open>
        <ui.AlertDialogContent rough={rough}>a</ui.AlertDialogContent>
      </ui.AlertDialog>
    ),
    '.sk-dialog',
  ],
  avatar: [(rough) => <ui.Avatar rough={rough} alt="a" />, '.sk-avatar'],
  badge: [(rough) => <ui.Badge rough={rough}>a</ui.Badge>, '.sk-badge'],
  button: [(rough) => <ui.Button rough={rough}>a</ui.Button>, '.sk-btn'],
  card: [(rough) => <ui.Card rough={rough}>a</ui.Card>, '.sk-card'],
  checkbox: [(rough) => <ui.Checkbox rough={rough} aria-label="a" />, '.sk-checkbox'],
  dialog: [
    (rough) => (
      <ui.Dialog open>
        <ui.DialogContent rough={rough}>a</ui.DialogContent>
      </ui.Dialog>
    ),
    '.sk-dialog',
  ],
  dropdownMenu: [
    (rough) => (
      <ui.DropdownMenu open>
        <ui.DropdownMenuTrigger>a</ui.DropdownMenuTrigger>
        <ui.DropdownMenuContent rough={rough}>
          <ui.DropdownMenuItem>b</ui.DropdownMenuItem>
        </ui.DropdownMenuContent>
      </ui.DropdownMenu>
    ),
    '.sk-menu',
  ],
  input: [(rough) => <ui.Input rough={rough} aria-label="a" />, '.sk-input'],
  paginationLink: [
    (rough) => <ui.PaginationLink rough={rough} isActive href="#a" />,
    '.sk-pagination__link',
  ],
  popover: [
    (rough) => (
      <ui.Popover open>
        <ui.PopoverTrigger>a</ui.PopoverTrigger>
        <ui.PopoverContent rough={rough}>b</ui.PopoverContent>
      </ui.Popover>
    ),
    '.sk-popover',
  ],
  progress: [(rough) => <ui.Progress rough={rough} value={50} aria-label="a" />, '.sk-progress'],
  radioGroup: [
    (rough) => (
      <ui.RadioGroup rough={rough}>
        <ui.Radio value="a" aria-label="a" />
      </ui.RadioGroup>
    ),
    '.sk-radio-group',
  ],
  select: [(rough) => <Fruit open={false} rough={rough} />, '.sk-select'],
  selectContent: [(rough) => <Fruit open rough={rough} />, '.sk-select__popup'],
  slider: [(rough) => <ui.Slider rough={rough} defaultValue={5} aria-label="a" />, '.sk-slider'],
  stickyNote: [(rough) => <ui.StickyNote rough={rough}>a</ui.StickyNote>, '.sk-note'],
  switch: [(rough) => <ui.Switch rough={rough} aria-label="a" />, '.sk-switch'],
  table: [(rough) => <ui.Table rough={rough} />, '.sk-table-frame'],
  tabs: [
    (rough) => (
      <ui.Tabs rough={rough} defaultValue="a">
        <ui.TabsContent value="a">b</ui.TabsContent>
      </ui.Tabs>
    ),
    '.sk-tabs',
  ],
  textarea: [(rough) => <ui.Textarea rough={rough} aria-label="a" />, '.sk-textarea'],
  toggle: [(rough) => <ui.Toggle rough={rough}>a</ui.Toggle>, '.sk-toggle'],
  tooltip: [
    (rough) => (
      <ui.Tooltip open>
        <ui.TooltipTrigger>a</ui.TooltipTrigger>
        <ui.TooltipContent rough={rough}>b</ui.TooltipContent>
      </ui.Tooltip>
    ),
    '.sk-tooltip',
  ],
  toaster: [(rough) => <Toasts rough={rough} />, '.sk-toast-viewport .sk-toast'],
};

function Fruit({
  open,
  rough,
  ...content
}: { open: boolean; rough?: Rough } & ui.SelectContentProps) {
  return (
    <ui.Select open={open}>
      <ui.SelectTrigger rough={rough} aria-label="a" />
      <ui.SelectContent rough={rough} {...content}>
        <ui.SelectItem value="a">蘋果</ui.SelectItem>
      </ui.SelectContent>
    </ui.Select>
  );
}

function AddToasts({ count }: { count: number }) {
  const { add } = ui.useToast();
  useEffect(() => {
    for (let i = 0; i < count; i++) add({ id: `t${i}`, title: 'a' });
  }, [add, count]);
  return null;
}
function Toasts({ count = 1, ...toaster }: ui.ToasterProps & { count?: number }) {
  return (
    <ui.ToastProvider timeout={0} limit={5}>
      <AddToasts count={count} />
      <ui.Toaster {...toaster} />
    </ui.ToastProvider>
  );
}

export const Rough: Story = {
  render: () => <div />,
  play: async () => {
    const same: string[] = [];
    for (const [name, [node, selector]] of Object.entries(withRough)) {
      const seen: string[] = [];
      for (const rough of [1, 2, 3] as const) {
        // the drawing sits on the element or one of its wrappers, so read from the match down
        seen.push(await mounted(node(rough), selector, drawing));
      }
      // the sticky note has two outline drawings only, so 2 and 3 look alike
      const levels = name === 'stickyNote' ? 2 : 3;
      if (new Set(seen).size !== levels) same.push(`${name}: ${new Set(seen).size} of 3 differ`);
    }
    await expect(same).toEqual([]);
  },
};

type Placement = Pick<ui.DropdownMenuContentProps, 'side' | 'align' | 'sideOffset' | 'alignOffset'>;
const placed = { side: 'bottom', align: 'start', sideOffset: 30, alignOffset: 12 } as const;

const popups: Record<string, [(p: Placement) => ReactNode, string, string]> = {
  popover: [
    (p) => (
      <ui.Popover open>
        <ui.PopoverTrigger id="anchor">a</ui.PopoverTrigger>
        <ui.PopoverContent {...p}>b</ui.PopoverContent>
      </ui.Popover>
    ),
    '#anchor',
    '.sk-popover',
  ],
  hoverCard: [
    (p) => (
      <ui.HoverCard open>
        <ui.HoverCardTrigger id="anchor" href="#a">
          anchor text
        </ui.HoverCardTrigger>
        <ui.HoverCardContent {...p}>b</ui.HoverCardContent>
      </ui.HoverCard>
    ),
    '#anchor',
    '.sk-popover',
  ],
  dropdownMenu: [
    (p) => (
      <ui.DropdownMenu open modal={false}>
        <ui.DropdownMenuTrigger id="anchor">a</ui.DropdownMenuTrigger>
        <ui.DropdownMenuContent {...p}>
          <ui.DropdownMenuItem>b</ui.DropdownMenuItem>
        </ui.DropdownMenuContent>
      </ui.DropdownMenu>
    ),
    '#anchor',
    '.sk-menu',
  ],
  select: [(p) => <Fruit open {...p} />, '.sk-select', '.sk-select__popup'],
  tooltip: [
    (p) => (
      <ui.Tooltip open>
        <ui.TooltipTrigger id="anchor">a</ui.TooltipTrigger>
        <ui.TooltipContent {...p}>b</ui.TooltipContent>
      </ui.Tooltip>
    ),
    '#anchor',
    '.sk-tooltip',
  ],
};

export const Placement_: Story = {
  name: 'Placement',
  render: () => <div />,
  play: async () => {
    const wrong: string[] = [];
    for (const [name, [node, anchor, popup]] of Object.entries(popups)) {
      const host = <div style={{ padding: '200px 60px', width: 120 }}>{node(placed)}</div>;
      // positioning is async, so wait for the popup to say where it went
      await mounted(host, `${popup}[data-side]`, () => null);
      const box = document.body.appendChild(document.createElement('div'));
      const root = createRoot(box);
      root.render(host);
      try {
        await waitFor(async () => {
          const a = document.querySelector(anchor)!.getBoundingClientRect();
          const el = document.querySelector<HTMLElement>(popup)!;
          // layout position of the positioner, which the open animation does not move
          const b = el.parentElement!.getBoundingClientRect();
          await expect([el.dataset.side, el.dataset.align]).toEqual(['bottom', 'start']);
          await expect(Math.round(b.top - a.bottom)).toBe(30);
          await expect(Math.round(b.left - a.left)).toBe(12);
        });
      } catch (error) {
        wrong.push(`${name}: ${(error as Error).message.slice(0, 200)}`);
      } finally {
        root.unmount();
        box.remove();
        await waitFor(() => expect(document.querySelector(popup)).toBeNull());
      }
    }
    await expect(wrong).toEqual([]);
  },
};

export const Values: Story = {
  render: () => <div />,
  play: async () => {
    await mounted(
      <ui.Progress value={15} min={10} max={20} aria-label="a" />,
      '.sk-progress',
      async (el) => {
        await expect(el.getAttribute('aria-valuenow')).toBe('15');
        await expect(el.style.getPropertyValue('--v')).toBe('0.5');
      },
    );
    await mounted(
      <ui.Slider defaultValue={15} min={10} max={20} aria-label="a" />,
      '.sk-slider input',
      async (el) =>
        await expect([el.getAttribute('min'), el.getAttribute('max')]).toEqual(['10', '20']),
    );
    const height = (rows: number) =>
      mounted(
        <ui.Textarea rows={rows} aria-label="a" />,
        '.sk-textarea__control',
        (el) => el.offsetHeight,
      );
    await expect(await height(8)).toBeGreaterThan(await height(3));
    await mounted(
      <ui.Textarea maxLength={5} aria-label="a" />,
      'textarea',
      async (el) => await expect((el as HTMLTextAreaElement).maxLength).toBe(5),
    );
    await mounted(
      <ui.Input type="password" placeholder="p" readOnly required aria-label="a" />,
      '.sk-input input',
      async (el) => {
        const input = el as HTMLInputElement;
        await expect([input.type, input.placeholder, input.readOnly, input.required]).toEqual([
          'password',
          'p',
          true,
          true,
        ]);
      },
    );
    for (const [name, node] of [
      ['checkbox', <ui.Checkbox readOnly aria-label="a" />],
      ['switch', <ui.Switch readOnly aria-label="a" />],
    ] as const) {
      await mounted(node, `.sk-${name}`, async (el) => {
        el.click();
        await expect(el.getAttribute('aria-checked')).toBe('false');
      });
    }
    const tall = (size: 'sm' | 'default' | 'lg') =>
      mounted(<ui.Button size={size}>a</ui.Button>, '.sk-btn', (el) => el.offsetHeight);
    await expect(await tall('sm')).toBeLessThan(await tall('default'));
    await expect(await tall('lg')).toBeGreaterThan(await tall('default'));
    // sizes follow the variables
    document.documentElement.style.setProperty('--sk-control-height', '52px');
    await expect(await tall('default')).toBe(52);
    document.documentElement.style.removeProperty('--sk-control-height');
    for (const position of ['top-left', 'bottom-right'] as const) {
      await mounted(<Toasts position={position} />, '.sk-toast', async (el) => {
        const box = el.getBoundingClientRect();
        await expect(box.top < window.innerHeight / 2).toBe(position === 'top-left');
      });
    }
    await mounted(
      <ui.Dialog open>
        <ui.DialogContent showClose={false}>a</ui.DialogContent>
      </ui.Dialog>,
      '.sk-dialog',
      async (el) => await expect(el.querySelector('.sk-close')).toBeNull(),
    );
    for (const side of ['left', 'right'] as const) {
      await mounted(
        <ui.Sheet open>
          <ui.SheetContent side={side}>a</ui.SheetContent>
        </ui.Sheet>,
        '.sk-sheet',
        async (el) => await expect(el.getAttribute('data-side')).toBe(side),
      );
    }
  },
};
