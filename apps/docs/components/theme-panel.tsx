'use client';
import { Button } from '@tegaki-ui/react';
import { useState } from 'react';

const VARS = {
  '--sk-ink': '#111111',
  '--sk-on-ink': '#ffffff',
  '--sk-fill': '#e0e0e0',
  '--sk-focus': '#2563eb',
  '--sk-bg': '#ffffff',
};
const DARK = {
  '--sk-ink': '#ededed',
  '--sk-on-ink': '#121212',
  '--sk-fill': '#2d2d2d',
  '--sk-focus': '#6ea8ff',
  '--sk-bg': '#121212',
};

export function ThemePanel({ light, dark, copy }: { light: string; dark: string; copy: string }) {
  const [values, setValues] = useState<Record<string, string>>(VARS);
  const apply = (next: Record<string, string>, dark?: boolean) => {
    // the variables without a picker (tape, highlighter, shadow) follow the class
    if (dark !== undefined) document.documentElement.classList.toggle('dark', dark);
    setValues(next);
    for (const [k, v] of Object.entries(next)) document.documentElement.style.setProperty(k, v);
  };
  const css = `:root{${Object.entries(values)
    .map(([k, v]) => `${k}:${v}`)
    .join(';')}}`;
  return (
    <div className="panel">
      {Object.entries(values).map(([k, v]) => (
        <label key={k}>
          <input
            type="color"
            value={v}
            onChange={(e) => apply({ ...values, [k]: e.target.value })}
          />{' '}
          {k}
        </label>
      ))}
      <Button onClick={() => apply(VARS, false)}>{light}</Button>
      <Button onClick={() => apply(DARK, true)}>{dark}</Button>
      <Button onClick={() => navigator.clipboard.writeText(css)}>{copy}</Button>
    </div>
  );
}
