'use client';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Accordion style={{ maxWidth: 360 }} defaultValue={['ship']}>
      <AccordionItem value="ship">
        <AccordionTrigger>When does it ship?</AccordionTrigger>
        <AccordionContent>Within three days</AccordionContent>
      </AccordionItem>
      <AccordionItem value="return">
        <AccordionTrigger>Can I return it?</AccordionTrigger>
        <AccordionContent>Within seven days</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
