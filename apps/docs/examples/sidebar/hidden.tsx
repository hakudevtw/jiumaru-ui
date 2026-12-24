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
      <SidebarInset>
        <SidebarTrigger spare />
      </SidebarInset>
    </SidebarProvider>
  );
}
