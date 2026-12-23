'use client';
import * as ui from '@tegaki-ui/react';
import { useState, type ReactNode } from 'react';
import type { Lang } from '../lib/i18n';
import { say, type Say } from '../lib/demo-words';
import { PROP_TEXT } from '../lib/props';
import { CodeBlock } from './code-block';

type Value = string | number | boolean;
type Control = { name: string; options: readonly Value[]; initial: Value };
type Demo = {
  controls: Control[];
  render: (v: Record<string, any>, t: Say) => ReactNode;
  /** The usage to copy, with the chosen props; imports are read from its tags. */
  code: (props: string, t: Say) => string;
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
const end = { display: 'flex', justifyContent: 'flex-end' } as const;
const END = "style={{ display: 'flex', justifyContent: 'flex-end' }}";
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
    render: (v, t) => <ui.Button {...v}>{t('Save')}</ui.Button>,
    code: (p, t) => `<Button${p}>${t('Save')}</Button>`,
  },
  badge: {
    controls: [pick('variant', 'primary', 'secondary', 'outline', 'destructive'), rough],
    render: (v, t) => <ui.Badge {...v}>{t('badge:New')}</ui.Badge>,
    code: (p, t) => `<Badge${p}>${t('badge:New')}</Badge>`,
  },
  card: {
    controls: [rough],
    render: (v, t) =>
      narrow(
        <ui.Card {...v}>
          <ui.CardTitle>{t('Weekend market')}</ui.CardTitle>
          <ui.CardDescription>{t('Saturday 2pm, at the east gate')}</ui.CardDescription>
          <div style={end}>
            <ui.Button>{t('Join')}</ui.Button>
          </div>
        </ui.Card>,
      ),
    code: (p, t) => `<Card${p}>
  <CardTitle>${t('Weekend market')}</CardTitle>
  <CardDescription>${t('Saturday 2pm, at the east gate')}</CardDescription>
  <div ${END}>
    <Button>${t('Join')}</Button>
  </div>
</Card>`,
  },
  'sticky-note': {
    controls: [rough],
    render: (v, t) => (
      <ui.StickyNote {...v}>
        <ui.Tape position="top" />
        <h3>{t('Remember')}</h3>
        <p>{t('Buy paint')}</p>
      </ui.StickyNote>
    ),
    code: (p, t) => `<StickyNote${p}>
  <Tape position="top" />
  <h3>${t('Remember')}</h3>
  <p>${t('Buy paint')}</p>
</StickyNote>`,
  },
  tape: {
    controls: [
      { name: 'variant', options: [1, 2, 3], initial: 1 },
      pick('position', 'top-left', 'top', 'top-right', 'bottom-left', 'bottom-right'),
    ],
    render: (v, t) => (
      <ui.Card style={{ position: 'relative', width: 240 }}>
        <ui.Tape {...v} />
        <ui.CardTitle>{t('Taped')}</ui.CardTitle>
      </ui.Card>
    ),
    code: (p, t) => `<Card style={{ position: 'relative' }}>
  <Tape${p} />
  <CardTitle>${t('Taped')}</CardTitle>
</Card>`,
  },
  input: {
    controls: [rough, flag('disabled')],
    render: (v, t) =>
      narrow(
        <>
          <ui.Label htmlFor="demo-email">{t('Email')}</ui.Label>
          <ui.Input {...v} id="demo-email" type="email" placeholder="you@example.com" />
        </>,
      ),
    code: (p, t) => `<Label htmlFor="email">${t('Email')}</Label>
<Input id="email" type="email" placeholder="you@example.com"${p} />`,
  },
  textarea: {
    controls: [rough, flag('disabled')],
    render: (v, t) =>
      narrow(
        <>
          <ui.Label htmlFor="demo-about">{t('About you')}</ui.Label>
          <ui.Textarea {...v} id="demo-about" placeholder={t('Write something')} />
        </>,
      ),
    code: (p, t) => `<Label htmlFor="about">${t('About you')}</Label>
<Textarea id="about" placeholder="${t('Write something')}"${p} />`,
  },
  checkbox: {
    controls: [rough, flag('indeterminate'), flag('disabled')],
    render: (v, t) => (
      <label style={beside}>
        <ui.Checkbox {...v} defaultChecked /> {t('Accept terms')}
      </label>
    ),
    code: (p, t) => `<label ${BESIDE}>
  <Checkbox defaultChecked${p} /> ${t('Accept terms')}
</label>`,
  },
  radio: {
    controls: [rough, flag('disabled')],
    render: (v, t) => (
      <ui.RadioGroup {...v} aria-label={t('Plan')} defaultValue="free">
        {PLANS.map(([value, label]) => (
          <label key={value} style={beside}>
            <ui.Radio value={value} /> {t(label)}
          </label>
        ))}
      </ui.RadioGroup>
    ),
    code: (p, t) => `<RadioGroup aria-label="${t('Plan')}" defaultValue="free"${p}>
${PLANS.map(
  ([value, label]) => `  <label ${BESIDE}>
    <Radio value="${value}" /> ${t(label)}
  </label>`,
).join('\n')}
</RadioGroup>`,
  },
  switch: {
    controls: [rough, flag('disabled')],
    render: (v, t) => (
      <label style={beside}>
        <ui.Switch {...v} defaultChecked /> {t('Airplane mode')}
      </label>
    ),
    code: (p, t) => `<label ${BESIDE}>
  <Switch defaultChecked${p} /> ${t('Airplane mode')}
</label>`,
  },
  slider: {
    controls: [rough, { name: 'step', options: [1, 10, 25], initial: 1 }, flag('disabled')],
    render: (v, t) => narrow(<ui.Slider {...v} defaultValue={50} aria-label={t('Volume')} />),
    code: (p, t) => `<Slider defaultValue={50} aria-label="${t('Volume')}"${p} />`,
  },
  progress: {
    controls: [{ name: 'value', options: [0, 25, 60, 100], initial: 60 }, rough],
    render: (v, t) => narrow(<ui.Progress {...v} value={v.value} aria-label={t('Upload')} />),
    code: (p, t) => `<Progress aria-label="${t('Upload')}"${p} />`,
  },
  avatar: {
    controls: [rough],
    render: (v, t) => <ui.Avatar {...v} alt={t('Ming')} data-placeholder="avatar-photo" />,
    code: (p, t) => `<Avatar alt="${t('Ming')}"${p} />`,
  },
  separator: {
    controls: [pick('variant', 'solid', 'dashed', 'dotted')],
    render: (v, t) =>
      narrow(
        // even space on both sides of the line, whatever margins the page gives paragraphs
        <div style={{ display: 'grid', gap: 12 }}>
          <span>{t('Morning market')}</span>
          <ui.Separator {...v} />
          <span>{t('Night market')}</span>
        </div>,
      ),
    code: (p, t) => `<div style={{ display: 'grid', gap: 12 }}>
  <span>${t('Morning market')}</span>
  <Separator${p} />
  <span>${t('Night market')}</span>
</div>`,
  },
  tabs: {
    controls: [rough, pick('orientation', 'horizontal', 'vertical')],
    render: (v, t) => (
      <ui.Tabs {...v} defaultValue="info">
        <ui.TabsList>
          <ui.TabsTrigger value="info">{t('About')}</ui.TabsTrigger>
          <ui.TabsTrigger value="stalls">{t('Stalls')}</ui.TabsTrigger>
        </ui.TabsList>
        <ui.TabsContent value="info">{t('Saturday 2pm')}</ui.TabsContent>
        <ui.TabsContent value="stalls">{t('Twenty stalls')}</ui.TabsContent>
      </ui.Tabs>
    ),
    code: (p, t) => `<Tabs defaultValue="info"${p}>
  <TabsList>
    <TabsTrigger value="info">${t('About')}</TabsTrigger>
    <TabsTrigger value="stalls">${t('Stalls')}</TabsTrigger>
  </TabsList>
  <TabsContent value="info">${t('Saturday 2pm')}</TabsContent>
  <TabsContent value="stalls">${t('Twenty stalls')}</TabsContent>
</Tabs>`,
  },
  accordion: {
    controls: [rough, flag('multiple')],
    render: (v, t) =>
      narrow(
        <ui.Accordion {...v}>
          {FAQ.map((question) => (
            <ui.AccordionItem key={question} value={question}>
              <ui.AccordionTrigger>{t(question)}</ui.AccordionTrigger>
              <ui.AccordionContent>{t('Within seven days')}</ui.AccordionContent>
            </ui.AccordionItem>
          ))}
        </ui.Accordion>,
      ),
    code: (p, t) => `<Accordion${p}>
${FAQ.map(
  (question) => `  <AccordionItem value="${t(question)}">
    <AccordionTrigger>${t(question)}</AccordionTrigger>
    <AccordionContent>${t('Within seven days')}</AccordionContent>
  </AccordionItem>`,
).join('\n')}
</Accordion>`,
  },
};

function snippet({ code, controls }: Demo, values: Record<string, Value>, t: Say) {
  const props = controls
    .filter(({ name, initial }) => name === 'value' || values[name] !== initial)
    .map(({ name }) => {
      const value = values[name];
      if (value === true) return ` ${name}`;
      return typeof value === 'string' ? ` ${name}="${value}"` : ` ${name}={${value}}`;
    })
    .join('');
  const usage = code(props, t);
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
  const t = say(lang);
  const [values, setValues] = useState<Record<string, Value>>(() =>
    Object.fromEntries(demo.controls.map((c) => [c.name, c.initial])),
  );
  const set = (name: string, value: Value) => setValues((old) => ({ ...old, [name]: value }));
  return (
    <div className="playground">
      <div className="preview-box" lang={lang}>
        {demo.render(values, t)}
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
      <CodeBlock code={snippet(demo, values, t)} copy={copy} copied={copied} />
    </div>
  );
}
