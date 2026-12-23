'use client';
import {
  Button,
  Checkbox,
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
  Progress,
  Slider,
  Switch,
  Toaster,
  ToastProvider,
  useToast,
} from '@tegaki-ui/react';
import { useState } from 'react';
import { say } from '../lib/demo-words';
import type { Lang } from '../lib/i18n';

function ShowToast({ lang }: { lang: Lang }) {
  const w = say(lang);
  const toast = useToast();
  return (
    <Button
      variant="primary"
      onClick={() => toast.add({ title: w('Saved'), description: w('Swipe to close') })}
    >
      {w('Show toast')}
    </Button>
  );
}

/** The liveliest components to play with on the home page. */
export function HomeTry({ lang }: { lang: Lang }) {
  const [value, setValue] = useState(60);
  const w = say(lang);
  // the slider also redraws everything here: the further right, the rougher
  const rough = value < 34 ? 1 : value < 67 ? 2 : undefined;
  return (
    <div className="home__try" data-rough={rough}>
      <div className="row">
        <ToastProvider>
          <ShowToast lang={lang} />
          <Toaster closeLabel={w('Close')} />
        </ToastProvider>
        <label className="home__choice">
          <Switch defaultChecked /> {w('Notifications')}
        </label>
        <label className="home__choice">
          <Checkbox defaultChecked /> {w('Remind me')}
        </label>
      </div>
      <Progress value={value} aria-label={w('Upload')} />
      <Slider
        value={value}
        onValueChange={(next) => setValue(typeof next === 'number' ? next : next[0])}
        aria-label={w('Upload')}
      />
      <Collapsible>
        <CollapsibleTrigger>{w('Order #4189')}</CollapsibleTrigger>
        <CollapsiblePanel>{w('2 stickers, 1 postcard')}</CollapsiblePanel>
      </Collapsible>
    </div>
  );
}
