'use client';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <ResizablePanelGroup style={{ width: 560, maxWidth: '100%', height: 200 }}>
      <ResizablePanel defaultSize="35%" minSize="20%" style={{ padding: 12 }}>
        Chapters
      </ResizablePanel>
      <ResizableHandle aria-label="Resize" />
      <ResizablePanel minSize="30%" style={{ padding: 12 }}>
        Contents
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
