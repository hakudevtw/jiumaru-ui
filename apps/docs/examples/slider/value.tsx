'use client';
import { Label, Slider } from '@jiumaru-ui/react';
import { useState } from 'react';

export default function Example() {
  const [volume, setVolume] = useState(40);
  return (
    <div style={{ maxWidth: 340 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Label>Volume</Label>
        <span>{volume}%</span>
      </div>
      <Slider value={volume} onValueChange={(v) => setVolume(v as number)} aria-label="Volume" />
    </div>
  );
}
