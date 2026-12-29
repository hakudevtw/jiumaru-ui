'use client';
import { Stepper } from '@jiumaru-ui/react';
import { useState } from 'react';

const steps = [{ title: '購物車' }, { title: '地址' }, { title: '付款' }, { title: '完成' }];

export default function Example() {
  const [step, setStep] = useState(2);
  return (
    <Stepper
      aria-label="結帳"
      steps={steps}
      value={step}
      onValueChange={setStep}
      doneLabel="完成"
    />
  );
}
