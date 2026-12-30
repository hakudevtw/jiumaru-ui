'use client';
import { Heatmap } from '@jiumaru-ui/chart';

const risks = [
  { chance: '높음', harm: '작음', score: 3 },
  { chance: '높음', harm: '보통', score: 6 },
  { chance: '높음', harm: '큼', score: 9 },
  { chance: '중간', harm: '작음', score: 2 },
  { chance: '중간', harm: '보통', score: 4 },
  { chance: '중간', harm: '큼', score: 6 },
  { chance: '낮음', harm: '작음', score: 1 },
  { chance: '낮음', harm: '보통', score: 2 },
  { chance: '낮음', harm: '큼', score: 3 },
];

export default function Example() {
  return <Heatmap aria-label="위험 매트릭스" data={risks} x="harm" y="chance" value="score" />;
}
