'use client';
import {
  Sidebar,
  SidebarGroup,
  SidebarInset,
  SidebarItem,
  SidebarProvider,
  SidebarTitle,
  SidebarTrigger,
} from '@jiumaru-ui/react';
import type { CSSProperties } from 'react';

export default function Example() {
  return (
    <SidebarProvider
      defaultOpen={false}
      style={{ width: '100%', '--sk-sidebar-height': '240px' } as CSSProperties}
    >
      <Sidebar
        collapsed="none"
        label="Chapters"
        header={
          <>
            <SidebarTitle>Drawing</SidebarTitle>
            <SidebarTrigger />
          </>
        }
      >
        <SidebarGroup label="Chapters">
          <SidebarItem href="#hidden" isActive>
            Paper
          </SidebarItem>
          <SidebarItem href="#hidden">Ink</SidebarItem>
          <SidebarItem href="#hidden">Brushes</SidebarItem>
        </SidebarGroup>
      </Sidebar>
      {/* in the middle, and in words: on a phone it is all there is to see */}
      <SidebarInset style={{ display: 'grid', placeItems: 'center' }}>
        <SidebarTrigger spare variant="outline" size="default" aria-label={undefined}>
          Open menu
        </SidebarTrigger>
      </SidebarInset>
    </SidebarProvider>
  );
}
