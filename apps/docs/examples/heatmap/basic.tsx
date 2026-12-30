'use client';
import { Heatmap } from '@jiumaru-ui/chart';

const risks = [
  { chance: 'High', harm: 'Small', score: 3 },
  { chance: 'High', harm: 'Medium', score: 6 },
  { chance: 'High', harm: 'Large', score: 9 },
  { chance: 'Middle', harm: 'Small', score: 2 },
  { chance: 'Middle', harm: 'Medium', score: 4 },
  { chance: 'Middle', harm: 'Large', score: 6 },
  { chance: 'Low', harm: 'Small', score: 1 },
  { chance: 'Low', harm: 'Medium', score: 2 },
  { chance: 'Low', harm: 'Large', score: 3 },
];

export default function Example() {
  return <Heatmap aria-label="Risk matrix" data={risks} x="harm" y="chance" value="score" />;
}
