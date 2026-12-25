'use client';
import { BackToTop } from '@jiumaru-ui/react';
import { useRef } from 'react';

// for the whole page, <BackToTop /> on its own is enough
export default function Example() {
  const list = useRef<HTMLDivElement>(null);
  return (
    <div style={{ position: 'relative', width: 280, maxWidth: '100%' }}>
      <div
        ref={list}
        tabIndex={0}
        role="region"
        aria-label="Orders"
        style={{ height: 220, overflow: 'auto' }}
      >
        {Array.from({ length: 30 }, (_, i) => (
          <p key={i}>Order no. {i + 1}</p>
        ))}
      </div>
      <BackToTop target={list} after={80} label="Back to top" />
    </div>
  );
}
