'use client';
import { Histogram } from '@jiumaru-ui/chart';

const scores = [31, 42, 45, 52, 55, 58, 61, 63, 64, 66, 68, 71, 74, 79, 83, 92];

export default function Example() {
  return <Histogram aria-label="How the scores are spread" label="People" bins={5} data={scores} />;
}
