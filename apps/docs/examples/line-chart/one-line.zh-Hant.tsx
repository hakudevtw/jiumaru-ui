'use client';
import { LineChart } from '@jiumaru-ui/chart';

const data = [
  { day: '週一', weight: 52.4 },
  { day: '週二', weight: 52.1 },
  { day: '週三', weight: 52.3 },
  { day: '週四', weight: 51.8 },
  { day: '週五', weight: 51.9 },
  { day: '週六', weight: 52.6 },
  { day: '週日', weight: 52.2 },
];

export default function Example() {
  return (
    <LineChart
      aria-label="早上量的體重"
      data={data}
      x="day"
      series={[{ key: 'weight', label: '體重' }]}
      min={51}
      locale="zh-TW"
      format={{ style: 'unit', unit: 'kilogram' }}
    />
  );
}
