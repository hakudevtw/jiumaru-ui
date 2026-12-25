'use client';
import { RadialChart } from '@jiumaru-ui/chart';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'center' }}>
      <RadialChart value={100} label="紅茶" />
      <RadialChart value={64} label="コーヒー" look="dots" />
      <RadialChart value={25} label="ジュース" color="var(--sk-info)" />
    </div>
  );
}
