'use client';
import { ChevronRightIcon, PlusIcon, SettingsIcon } from '@jiumaru-ui/icons';
import { Button } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Button>
        Next <ChevronRightIcon />
      </Button>
      <Button aria-label="Settings">
        <SettingsIcon />
      </Button>
      <Button variant="primary">
        <PlusIcon /> New note
      </Button>
    </div>
  );
}
