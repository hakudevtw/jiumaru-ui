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
        label="主選單"
        closeLabel="關閉"
        header={
          <>
            <SidebarTitle icon={<HouseIcon />}>週末市集</SidebarTitle>
            <SidebarTrigger aria-label="開關側邊欄" />
          </>
        }
        footer={
          <SidebarGroup>
            <SidebarItem href="#sidebar" icon={<SettingsIcon />}>
              設定
            </SidebarItem>
          </SidebarGroup>
        }
      >
        <SidebarGroup label="工作">
          <SidebarItem href="#sidebar" icon={<InboxIcon />} isActive>
            收件匣
          </SidebarItem>
          <SidebarItem href="#sidebar" icon={<CalendarIcon />}>
            行事曆
          </SidebarItem>
          <SidebarItem href="#sidebar" icon={<UsersIcon />}>
            團隊
          </SidebarItem>
        </SidebarGroup>
      </Sidebar>
      {/* in the middle, and in words: on a phone it is all there is to see */}
      <SidebarInset style={{ display: 'grid', placeItems: 'center' }}>
        <SidebarTrigger spare variant="outline" size="default" aria-label={undefined}>
          打開選單
        </SidebarTrigger>
      </SidebarInset>
    </SidebarProvider>
  );
}
