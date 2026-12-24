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
        label="メインメニュー"
        closeLabel="閉じる"
        header={
          <>
            <SidebarTitle icon={<HouseIcon />}>週末マーケット</SidebarTitle>
            <SidebarTrigger aria-label="サイドバーの開閉" />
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
        <SidebarGroup label="仕事">
          <SidebarItem href="#sidebar" icon={<InboxIcon />} isActive>
            受信トレイ
          </SidebarItem>
          <SidebarItem href="#sidebar" icon={<CalendarIcon />}>
            カレンダー
          </SidebarItem>
          <SidebarItem href="#sidebar" icon={<UsersIcon />}>
            チーム
          </SidebarItem>
        </SidebarGroup>
      </Sidebar>
      <SidebarInset>
        <SidebarTrigger spare aria-label="サイドバーの開閉" />
      </SidebarInset>
    </SidebarProvider>
  );
}
