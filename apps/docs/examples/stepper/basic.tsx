'use client';
import { Stepper } from '@jiumaru-ui/react';
import { useState } from 'react';

const steps = [{ title: 'Cart' }, { title: 'Address' }, { title: 'Payment' }, { title: 'Done' }];

export default function Example() {
  const [step, setStep] = useState(2);
  return (
    <Stepper
      aria-label="Checkout"
      steps={steps}
      value={step}
      onValueChange={setStep}
      doneLabel="done"
    />
  );
}
