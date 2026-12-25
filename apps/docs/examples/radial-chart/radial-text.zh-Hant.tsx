'use client';
import { RadialChart } from '@jiumaru-ui/chart';

export default function Example() {
  return (
    <RadialChart value={3} max={5} label="讀完的書">
      <b>3 / 5</b>
    </RadialChart>
  );
}
