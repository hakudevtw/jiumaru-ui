'use client';
import * as ui from '@tegaki-ui/react';
import { useState, type ReactNode } from 'react';
import type { Lang } from '../lib/i18n';
import { PROP_TEXT } from '../lib/props';
import { CodeBlock } from './code-block';

type Value = string | number | boolean;
type Control = { name: string; options: readonly Value[]; initial: Value };
type Demo = {
  controls: Control[];
  render: (v: Record<string, any>) => ReactNode;
  /** The component and children written in the snippet. */
  tag: string;
  attrs?: string;
  children?: string;
};

const rough: Control = { name: 'rough', options: [1, 2, 3], initial: 2 };
const flag = (name: string): Control => ({ name, options: [false, true], initial: false });
const pick = (name: string, ...options: string[]): Control => ({
  name,
  options,
  initial: options[0],
});
const narrow = (children: ReactNode) => <div style={{ width: 'min(320px, 100%)' }}>{children}</div>;

const DEMOS: Record<string, Demo> = {
  button: {
    controls: [
      pick('variant', 'primary', 'outline', 'secondary', 'destructive', 'ghost', 'link'),
      pick('size', 'default', 'sm', 'lg'),
      rough,
      flag('loading'),
      flag('disabled'),
    ],
    render: (v) => <ui.Button {...v}>Save</ui.Button>,
    tag: 'Button',
    children: 'Save',
  },
  badge: {
    controls: [pick('variant', 'primary', 'secondary', 'outline', 'destructive'), rough],
    render: (v) => <ui.Badge {...v}>New</ui.Badge>,
    tag: 'Badge',
    children: 'New',
  },
  card: {
    controls: [rough],
    render: (v) => (
      <ui.Card {...v}>
        <ui.CardTitle>Weekend market</ui.CardTitle>
        <ui.CardDescription>Saturday 2pm, at the east gate.</ui.CardDescription>
      </ui.Card>
    ),
    tag: 'Card',
    children: '…',
  },
  'sticky-note': {
    controls: [rough],
    render: (v) => (
      <ui.StickyNote {...v}>
        <ui.Tape position="top" />
        <h3>Remember</h3>
        <p>Buy paint.</p>
      </ui.StickyNote>
    ),
    tag: 'StickyNote',
    children: '…',
  },
  tape: {
    controls: [
      { name: 'variant', options: [1, 2, 3], initial: 1 },
      pick('position', 'top-left', 'top', 'top-right', 'bottom-left', 'bottom-right'),
    ],
    render: (v) => (
      <ui.Card style={{ position: 'relative', width: 240 }}>
        <ui.Tape {...v} />
        <ui.CardTitle>Taped</ui.CardTitle>
      </ui.Card>
    ),
    tag: 'Tape',
  },
  input: {
    controls: [rough, flag('disabled')],
    render: (v) => narrow(<ui.Input {...v} aria-label="Name" placeholder="Your name" />),
    tag: 'Input',
  },
  textarea: {
    controls: [rough, flag('disabled')],
    render: (v) => narrow(<ui.Textarea {...v} aria-label="About" placeholder="Write something" />),
    tag: 'Textarea',
  },
  checkbox: {
    controls: [rough, flag('indeterminate'), flag('disabled')],
    render: (v) => <ui.Checkbox {...v} defaultChecked aria-label="Sample" />,
    tag: 'Checkbox',
    attrs: ' defaultChecked',
  },
  radio: {
    controls: [rough, flag('disabled')],
    render: (v) => (
      <ui.RadioGroup {...v} aria-label="Delivery" defaultValue="a">
        <ui.Radio value="a" aria-label="Pick up" />
        <ui.Radio value="b" aria-label="Deliver" />
      </ui.RadioGroup>
    ),
    tag: 'RadioGroup',
    children: '…',
  },
  switch: {
    controls: [rough, flag('disabled')],
    render: (v) => <ui.Switch {...v} defaultChecked aria-label="Sample" />,
    tag: 'Switch',
    attrs: ' defaultChecked',
  },
  slider: {
    controls: [rough, { name: 'step', options: [1, 10, 25], initial: 1 }, flag('disabled')],
    render: (v) => narrow(<ui.Slider {...v} defaultValue={50} aria-label="Volume" />),
    tag: 'Slider',
    attrs: ' defaultValue={50}',
  },
  progress: {
    controls: [{ name: 'value', options: [0, 25, 60, 100], initial: 60 }, rough],
    render: (v) => narrow(<ui.Progress {...v} value={v.value} aria-label="Upload" />),
    tag: 'Progress',
  },
  avatar: {
    controls: [rough],
    render: (v) => <ui.Avatar {...v} alt="Ming" data-placeholder="avatar-photo" />,
    tag: 'Avatar',
    attrs: ' alt="Ming"',
  },
  separator: {
    controls: [pick('variant', 'solid', 'dashed', 'dotted')],
    render: (v) => narrow(<ui.Separator {...v} />),
    tag: 'Separator',
  },
  tabs: {
    controls: [rough, pick('orientation', 'horizontal', 'vertical')],
    render: (v) => (
      <ui.Tabs {...v} defaultValue="info">
        <ui.TabsList>
          <ui.TabsTrigger value="info">About</ui.TabsTrigger>
          <ui.TabsTrigger value="stalls">Stalls</ui.TabsTrigger>
        </ui.TabsList>
        <ui.TabsContent value="info">Saturday 2pm.</ui.TabsContent>
        <ui.TabsContent value="stalls">Twenty stalls.</ui.TabsContent>
      </ui.Tabs>
    ),
    tag: 'Tabs',
    children: '…',
  },
  accordion: {
    controls: [rough, flag('multiple')],
    render: (v) =>
      narrow(
        <ui.Accordion {...v}>
          {['When does it ship?', 'Can I return it?'].map((question) => (
            <ui.AccordionItem key={question} value={question}>
              <ui.AccordionTrigger>{question}</ui.AccordionTrigger>
              <ui.AccordionContent>Within seven days.</ui.AccordionContent>
            </ui.AccordionItem>
          ))}
        </ui.Accordion>,
      ),
    tag: 'Accordion',
    children: '…',
  },
};

function snippet({ tag, attrs = '', children, controls }: Demo, values: Record<string, Value>) {
  const props = controls
    // only what differs from the component's own default needs writing
    .filter(({ name }) => values[name] !== false && values[name] !== 'default')
    .map(({ name }) => {
      const value = values[name];
      if (value === true) return ` ${name}`;
      return typeof value === 'string' ? ` ${name}="${value}"` : ` ${name}={${value}}`;
    })
    .join('');
  const open = `<${tag}${attrs}${props}`;
  return children ? `${open}>${children}</${tag}>` : `${open} />`;
}

export function Playground({
  slug,
  lang,
  copy,
  copied,
}: {
  slug: string;
  lang: Lang;
  copy: string;
  copied: string;
}) {
  const demo = DEMOS[slug];
  const [values, setValues] = useState<Record<string, Value>>(() =>
    Object.fromEntries(demo.controls.map((c) => [c.name, c.initial])),
  );
  const set = (name: string, value: Value) => setValues((old) => ({ ...old, [name]: value }));
  return (
    <div className="playground">
      <div className="preview-box" lang="en">
        {demo.render(values)}
      </div>
      <div className="playground__controls">
        {demo.controls.map(({ name, options }) => (
          <div key={name} className="playground__control">
            <span title={PROP_TEXT[name][lang]}>{name}</span>
            {typeof options[0] === 'boolean' ? (
              <ui.Switch
                aria-label={name}
                checked={values[name] as boolean}
                onCheckedChange={(on) => set(name, on)}
              />
            ) : (
              <ui.ToggleGroup
                aria-label={name}
                value={[String(values[name])]}
                // pressing the active one again must not leave the prop empty
                onValueChange={([next]) =>
                  next !== undefined &&
                  set(
                    name,
                    options.find((o) => String(o) === next)!,
                  )
                }
              >
                {options.map((option) => (
                  <ui.Toggle key={String(option)} value={String(option)} size="sm">
                    {String(option)}
                  </ui.Toggle>
                ))}
              </ui.ToggleGroup>
            )}
          </div>
        ))}
      </div>
      <CodeBlock code={snippet(demo, values)} copy={copy} copied={copied} />
    </div>
  );
}
