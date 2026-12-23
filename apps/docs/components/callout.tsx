import { CircleCheckIcon, CircleXIcon } from '@jiumaru-ui/icons';
import { Card } from '@jiumaru-ui/react';

// The frame is the ordinary Card for now; a drawing of its own would replace it here.
export function Callout({
  tone,
  title,
  children,
}: {
  tone: 'use' | 'avoid';
  title: string;
  children: React.ReactNode;
}) {
  const Icon = tone === 'use' ? CircleCheckIcon : CircleXIcon;
  return (
    <Card className="callout" data-placeholder="callout">
      <Icon className="callout__icon" />
      <div>
        <strong>{title}</strong>
        <p>{children}</p>
      </div>
    </Card>
  );
}
