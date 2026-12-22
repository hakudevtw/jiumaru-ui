'use client';
import { ChevronRightIcon, PlusIcon, SettingsIcon } from '@tegaki-ui/icons';
import { Button } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Button variant="primary">
        <PlusIcon /> New note
      </Button>
      <Button>
        Next <ChevronRightIcon />
      </Button>
      <Button aria-label="Settings">
        <SettingsIcon />
      </Button>
    </div>
  );
}
