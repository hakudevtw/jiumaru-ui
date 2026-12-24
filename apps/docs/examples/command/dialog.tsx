'use client';
import { InboxIcon, SettingsIcon, UserIcon } from '@jiumaru-ui/icons';
import { Button, CommandDialog, Kbd } from '@jiumaru-ui/react';
import { useEffect, useState } from 'react';

export default function Example() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      if (event.key === 'j' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((now) => !now);
      }
    };
    addEventListener('keydown', press);
    return () => removeEventListener('keydown', press);
  }, []);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <Button onClick={() => setOpen(true)}>Open commands</Button>
      <Kbd>⌘J</Kbd>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        groups={[
          {
            label: 'Go to',
            items: [
              { value: 'inbox', label: 'Inbox', icon: <InboxIcon /> },
              { value: 'profile', label: 'Profile', icon: <UserIcon /> },
              { value: 'settings', label: 'Settings', icon: <SettingsIcon /> },
            ],
          },
        ]}
      />
    </div>
  );
}
