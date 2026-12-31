'use client';
import { CalendarIcon, HouseIcon, InboxIcon, SettingsIcon, UsersIcon } from '@jiumaru-ui/icons';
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
    <SidebarProvider style={{ width: '100%', '--sk-sidebar-height': '340px' } as CSSProperties}>
      <Sidebar
        label="Main menu"
        closeLabel="Close"
        header={
          <>
            <SidebarTitle icon={<HouseIcon />}>Weekend market</SidebarTitle>
            <SidebarTrigger aria-label="Toggle sidebar" />
          </>
        }
        footer={
          <SidebarGroup>
            <SidebarItem href="#sidebar" icon={<SettingsIcon />}>
              Settings
            </SidebarItem>
          </SidebarGroup>
        }
      >
        <SidebarGroup label="Work">
          <SidebarItem href="#sidebar" icon={<InboxIcon />} isActive>
            Inbox
          </SidebarItem>
          <SidebarItem href="#sidebar" icon={<CalendarIcon />}>
            Calendar
          </SidebarItem>
          <SidebarItem href="#sidebar" icon={<UsersIcon />}>
            Team
          </SidebarItem>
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
