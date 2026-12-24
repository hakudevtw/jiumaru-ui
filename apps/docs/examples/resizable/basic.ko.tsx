'use client';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <ResizablePanelGroup style={{ width: 560, maxWidth: '100%', height: 200 }}>
      <ResizablePanel defaultSize="35%" minSize="20%" style={{ padding: 12 }}>
        목차
      </ResizablePanel>
      <ResizableHandle aria-label="크기 조절" />
      <ResizablePanel minSize="30%" style={{ padding: 12 }}>
        내용
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
