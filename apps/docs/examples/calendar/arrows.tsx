'use client';
import { Calendar } from '@jiumaru-ui/react';
import { useState } from 'react';

export default function Example() {
  const [day, setDay] = useState<Date>();
  return <Calendar mode="single" captionLayout="label" selected={day} onSelect={setDay} />;
}
