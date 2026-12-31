'use client';
import { CalendarIcon, InboxIcon, SearchIcon, SettingsIcon, UserIcon } from '@jiumaru-ui/icons';
import { Card, Command } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Card
      style={{ boxSizing: 'border-box', width: 460, maxWidth: '100%', padding: '24px 20px 20px' }}
    >
      <Command
        placeholder="Search for a command"
        emptyText="No results"
        groups={[
          {
            label: 'Go to',
            items: [
              { value: 'calendar', label: 'Calendar', icon: <CalendarIcon /> },
              { value: 'inbox', label: 'Inbox', icon: <InboxIcon /> },
              { value: 'search', label: 'Search', icon: <SearchIcon /> },
            ],
          },
          {
            label: 'Account',
            items: [
              { value: 'profile', label: 'Profile', icon: <UserIcon />, shortcut: '⌘P' },
              { value: 'settings', label: 'Settings', icon: <SettingsIcon />, shortcut: '⌘,' },
            ],
          },
        ]}
      />
    </Card>
  );
}
