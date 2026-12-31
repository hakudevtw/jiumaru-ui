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
        label="주 메뉴"
        closeLabel="닫기"
        header={
          <>
            <SidebarTitle icon={<HouseIcon />}>주말 장터</SidebarTitle>
            <SidebarTrigger aria-label="사이드바 열기/닫기" />
          </>
        }
        footer={
          <SidebarGroup>
            <SidebarItem href="#sidebar" icon={<SettingsIcon />}>
              설정
            </SidebarItem>
          </SidebarGroup>
        }
      >
        <SidebarGroup label="작업">
          <SidebarItem href="#sidebar" icon={<InboxIcon />} isActive>
            받은 편지함
          </SidebarItem>
          <SidebarItem href="#sidebar" icon={<CalendarIcon />}>
            캘린더
          </SidebarItem>
          <SidebarItem href="#sidebar" icon={<UsersIcon />}>
            팀
          </SidebarItem>
        </SidebarGroup>
      </Sidebar>
      {/* in the middle, and in words: on a phone it is all there is to see */}
      <SidebarInset style={{ display: 'grid', placeItems: 'center' }}>
        <SidebarTrigger spare variant="outline" size="default" aria-label={undefined}>
          메뉴 열기
        </SidebarTrigger>
      </SidebarInset>
    </SidebarProvider>
  );
}
