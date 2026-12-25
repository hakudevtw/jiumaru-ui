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
        aria-label="注文"
        style={{ height: 220, overflow: 'auto' }}
      >
        {Array.from({ length: 30 }, (_, i) => (
          <p key={i}>注文番号 {i + 1}</p>
        ))}
      </div>
      <BackToTop target={list} after={80} label="一番上に戻る" />
    </div>
  );
}
