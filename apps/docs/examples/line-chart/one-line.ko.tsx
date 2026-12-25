'use client';
import { LineChart } from '@jiumaru-ui/chart';

const data = [
  { day: '월', weight: 52.4 },
  { day: '화', weight: 52.1 },
  { day: '수', weight: 52.3 },
  { day: '목', weight: 51.8 },
  { day: '금', weight: 51.9 },
  { day: '토', weight: 52.6 },
  { day: '일', weight: 52.2 },
];

export default function Example() {
  return (
    <LineChart
      aria-label="아침 몸무게"
      data={data}
      x="day"
      series={[{ key: 'weight', label: '몸무게' }]}
      min={51}
      locale="ko-KR"
      format={{ style: 'unit', unit: 'kilogram' }}
    />
  );
}
