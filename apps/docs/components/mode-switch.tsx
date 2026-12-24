'use client';
import { MoonIcon, SunIcon } from '@jiumaru-ui/icons';
import { Switch } from '@jiumaru-ui/react';

/** The light and dark switch, with a sun or a moon riding on its knob. */
export function ModeSwitch({
  dark,
  onChange,
  label,
}: {
  dark: boolean;
  onChange: (dark: boolean) => void;
  label: string;
}) {
  const Mode = dark ? MoonIcon : SunIcon;
  return (
    <span className="mode-switch" data-dark={dark || undefined}>
      <Switch checked={dark} onCheckedChange={onChange} aria-label={label} />
      <Mode aria-hidden="true" />
    </span>
  );
}
