'use client';
import { RadialChart } from '@jiumaru-ui/chart';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'center' }}>
      <RadialChart value={100} label="홍차" />
      <RadialChart value={64} label="커피" look="dots" />
      <RadialChart value={25} label="주스" color="var(--sk-info)" />
    </div>
  );
}
