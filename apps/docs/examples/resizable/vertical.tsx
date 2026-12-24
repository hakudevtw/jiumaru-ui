'use client';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <ResizablePanelGroup
      orientation="vertical"
      style={{ width: 400, maxWidth: '100%', height: 260 }}
    >
      <ResizablePanel defaultSize="60%" minSize="20%" style={{ padding: 12 }}>
        Above
      </ResizablePanel>
      <ResizableHandle aria-label="Resize" />
      <ResizablePanel minSize="20%" style={{ padding: 12 }}>
        Below
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
