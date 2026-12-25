'use client';
import { LineChart } from '@jiumaru-ui/chart';

const data = [
  { day: '月', weight: 52.4 },
  { day: '火', weight: 52.1 },
  { day: '水', weight: 52.3 },
  { day: '木', weight: 51.8 },
  { day: '金', weight: 51.9 },
  { day: '土', weight: 52.6 },
  { day: '日', weight: 52.2 },
];

export default function Example() {
  return (
    <LineChart
      aria-label="朝の体重"
      data={data}
      x="day"
      series={[{ key: 'weight', label: '体重' }]}
      min={51}
      locale="ja-JP"
      format={{ style: 'unit', unit: 'kilogram' }}
    />
  );
}
