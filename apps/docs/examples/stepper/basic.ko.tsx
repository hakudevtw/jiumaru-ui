'use client';
import { Stepper } from '@jiumaru-ui/react';
import { useState } from 'react';

const steps = [{ title: '장바구니' }, { title: '주소' }, { title: '결제' }, { title: '완료' }];

export default function Example() {
  const [step, setStep] = useState(2);
  return (
    <Stepper
      aria-label="주문하기"
      steps={steps}
      value={step}
      onValueChange={setStep}
      doneLabel="완료"
    />
  );
}
