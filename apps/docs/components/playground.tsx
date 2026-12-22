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
  /** The usage to copy, with the chosen props; imports are read from its tags. */
  code: (props: string) => string;
};

// each control starts at the component's own default, so the snippet only lists what was changed
const rough: Control = { name: 'rough', options: [1, 2, 3], initial: 3 };
const flag = (name: string): Control => ({ name, options: [false, true], initial: false });
const pick = (name: string, ...options: string[]): Control => ({
  name,
  options,
  initial: options[0],
});
const narrow = (children: ReactNode) => <div style={{ width: 'min(320px, 100%)' }}>{children}</div>;
const beside = { display: 'flex', alignItems: 'center', gap: 8 } as const;
const BESIDE = "style={{ display: 'flex', alignItems: 'center', gap: 8 }}";
const PLANS = [
  ['free', 'Free'],
  ['plus', 'Plus'],
  ['team', 'Team'],
];
const FAQ = ['When does it ship?', 'Can I return it?'];

const DEMOS: Record<string, Demo> = {
  button: {
    controls: [
      pick('variant', 'outline', 'primary', 'secondary', 'destructive', 'ghost', 'link'),
      pick('size', 'default', 'sm', 'lg'),
      rough,
      flag('loading'),
      flag('disabled'),
    ],
    render: (v) => <ui.Button {...v}>Save</ui.Button>,
    code: (p) => `<Button${p}>Save</Button>`,
  },
  badge: {
    controls: [pick('variant', 'primary', 'secondary', 'outline', 'destructive'), rough],
    render: (v) => <ui.Badge {...v}>New</ui.Badge>,
    code: (p) => `<Badge${p}>New</Badge>`,
  },
  card: {
    controls: [rough],
    render: (v) =>
      narrow(
        <ui.Card {...v}>
          <ui.CardTitle>Weekend market</ui.CardTitle>
          <ui.CardDescription>Saturday 2pm, at the east gate.</ui.CardDescription>
          <ui.Button>Join</ui.Button>
        </ui.Card>,
      ),
    code: (p) => `<Card${p}>
  <CardTitle>Weekend market</CardTitle>
  <CardDescription>Saturday 2pm, at the east gate.</CardDescription>
  <Button>Join</Button>
</Card>`,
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
    code: (p) => `<StickyNote${p}>
  <Tape position="top" />
  <h3>Remember</h3>
  <p>Buy paint.</p>
</StickyNote>`,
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
    code: (p) => `<Card style={{ position: 'relative' }}>
  <Tape${p} />
  <CardTitle>Taped</CardTitle>
</Card>`,
  },
  input: {
    controls: [rough, flag('disabled')],
    render: (v) =>
      narrow(
        <>
          <ui.Label htmlFor="demo-email">Email</ui.Label>
          <ui.Input {...v} id="demo-email" type="email" placeholder="you@example.com" />
        </>,
      ),
    code: (p) => `<Label htmlFor="email">Email</Label>
<Input id="email" type="email" placeholder="you@example.com"${p} />`,
  },
  textarea: {
    controls: [rough, flag('disabled')],
    render: (v) =>
      narrow(
        <>
          <ui.Label htmlFor="demo-about">About you</ui.Label>
          <ui.Textarea {...v} id="demo-about" placeholder="Write something" />
        </>,
      ),
    code: (p) => `<Label htmlFor="about">About you</Label>
<Textarea id="about" placeholder="Write something"${p} />`,
  },
  checkbox: {
    controls: [rough, flag('indeterminate'), flag('disabled')],
    render: (v) => (
      <label style={beside}>
        <ui.Checkbox {...v} defaultChecked /> Accept terms
      </label>
    ),
    code: (p) => `<label ${BESIDE}>
  <Checkbox defaultChecked${p} /> Accept terms
</label>`,
  },
  radio: {
    controls: [rough, flag('disabled')],
    render: (v) => (
      <ui.RadioGroup {...v} aria-label="Plan" defaultValue="free">
        {PLANS.map(([value, label]) => (
          <label key={value} style={beside}>
            <ui.Radio value={value} /> {label}
          </label>
        ))}
      </ui.RadioGroup>
    ),
    code: (p) => `<RadioGroup aria-label="Plan" defaultValue="free"${p}>
${PLANS.map(
  ([value, label]) => `  <label ${BESIDE}>
    <Radio value="${value}" /> ${label}
  </label>`,
).join('\n')}
</RadioGroup>`,
  },
  switch: {
    controls: [rough, flag('disabled')],
    render: (v) => (
      <label style={beside}>
        <ui.Switch {...v} defaultChecked /> Airplane mode
      </label>
    ),
    code: (p) => `<label ${BESIDE}>
  <Switch defaultChecked${p} /> Airplane mode
</label>`,
  },
  slider: {
    controls: [rough, { name: 'step', options: [1, 10, 25], initial: 1 }, flag('disabled')],
    render: (v) => narrow(<ui.Slider {...v} defaultValue={50} aria-label="Volume" />),
    code: (p) => `<Slider defaultValue={50} aria-label="Volume"${p} />`,
  },
  progress: {
    controls: [{ name: 'value', options: [0, 25, 60, 100], initial: 60 }, rough],
    render: (v) => narrow(<ui.Progress {...v} value={v.value} aria-label="Upload" />),
    code: (p) => `<Progress aria-label="Upload"${p} />`,
  },
  avatar: {
    controls: [rough],
    render: (v) => <ui.Avatar {...v} alt="Ming" data-placeholder="avatar-photo" />,
    code: (p) => `<Avatar alt="Ming"${p} />`,
  },
  separator: {
    controls: [pick('variant', 'solid', 'dashed', 'dotted')],
    render: (v) =>
      narrow(
        // even space on both sides of the line, whatever margins the page gives paragraphs
        <div style={{ display: 'grid', gap: 12 }}>
          <span>Morning market</span>
          <ui.Separator {...v} />
          <span>Night market</span>
        </div>,
      ),
    code: (p) => `<div style={{ display: 'grid', gap: 12 }}>
  <span>Morning market</span>
  <Separator${p} />
  <span>Night market</span>
</div>`,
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
    code: (p) => `<Tabs defaultValue="info"${p}>
  <TabsList>
    <TabsTrigger value="info">About</TabsTrigger>
    <TabsTrigger value="stalls">Stalls</TabsTrigger>
  </TabsList>
  <TabsContent value="info">Saturday 2pm.</TabsContent>
  <TabsContent value="stalls">Twenty stalls.</TabsContent>
</Tabs>`,
  },
  accordion: {
    controls: [rough, flag('multiple')],
    render: (v) =>
      narrow(
        <ui.Accordion {...v}>
          {FAQ.map((question) => (
            <ui.AccordionItem key={question} value={question}>
              <ui.AccordionTrigger>{question}</ui.AccordionTrigger>
              <ui.AccordionContent>Within seven days.</ui.AccordionContent>
            </ui.AccordionItem>
          ))}
        </ui.Accordion>,
      ),
    code: (p) => `<Accordion${p}>
${FAQ.map(
  (question) => `  <AccordionItem value="${question}">
    <AccordionTrigger>${question}</AccordionTrigger>
    <AccordionContent>Within seven days.</AccordionContent>
  </AccordionItem>`,
).join('\n')}
</Accordion>`,
  },
};

function snippet({ code, controls }: Demo, values: Record<string, Value>) {
  const props = controls
    .filter(({ name, initial }) => name === 'value' || values[name] !== initial)
    .map(({ name }) => {
      const value = values[name];
      if (value === true) return ` ${name}`;
      return typeof value === 'string' ? ` ${name}="${value}"` : ` ${name}={${value}}`;
    })
    .join('');
  const usage = code(props);
  const names = [...new Set([...usage.matchAll(/<([A-Z]\w*)/g)].map((m) => m[1]))].sort();
  return `import { ${names.join(', ')} } from '@tegaki-ui/react';\n\n${usage}`;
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
            <code title={PROP_TEXT[name][lang]}>{name}</code>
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
