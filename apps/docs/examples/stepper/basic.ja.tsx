'use client';
import { Stepper } from '@jiumaru-ui/react';
import { useState } from 'react';

const steps = [{ title: 'カート' }, { title: '住所' }, { title: '支払い' }, { title: '完了' }];

export default function Example() {
  const [step, setStep] = useState(2);
  return (
    <Stepper
      aria-label="購入手続き"
      steps={steps}
      value={step}
      onValueChange={setStep}
      doneLabel="完了"
    />
  );
}
