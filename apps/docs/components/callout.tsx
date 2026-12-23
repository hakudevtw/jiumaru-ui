import { CircleCheckIcon, CircleXIcon } from '@jiumaru-ui/icons';
import { StickyNote, Tape } from '@jiumaru-ui/react';

/** A taped note: what the component is good for, or not. */
export function Callout({
  tone,
  title,
  children,
}: {
  tone: 'use' | 'avoid';
  title: string;
  children: React.ReactNode;
}) {
  const use = tone === 'use';
  const Icon = use ? CircleCheckIcon : CircleXIcon;
  return (
    <StickyNote className="callout">
      <Tape position="top" variant={use ? 1 : 2} />
      <Icon className="callout__icon" />
      <div>
        <strong>{title}</strong>
        <p>{children}</p>
      </div>
    </StickyNote>
  );
}
