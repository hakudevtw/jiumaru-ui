'use client';
import { Heatmap } from '@jiumaru-ui/chart';

const risks = [
  { chance: '高', harm: '小', score: 3 },
  { chance: '高', harm: '中', score: 6 },
  { chance: '高', harm: '大', score: 9 },
  { chance: '中', harm: '小', score: 2 },
  { chance: '中', harm: '中', score: 4 },
  { chance: '中', harm: '大', score: 6 },
  { chance: '低', harm: '小', score: 1 },
  { chance: '低', harm: '中', score: 2 },
  { chance: '低', harm: '大', score: 3 },
];

export default function Example() {
  return <Heatmap aria-label="リスクマトリクス" data={risks} x="harm" y="chance" value="score" />;
}
