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
  Toggle,
  ToggleGroup,
  useToast,
} from '@tegaki-ui/react';
import { useState } from 'react';
import { say } from '../lib/demo-words';
import { STRINGS, type Lang } from '../lib/i18n';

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

/** The liveliest components to play with on the home page; the first row redraws the rest. */
export function HomeTry({ lang }: { lang: Lang }) {
  const [rough, setRough] = useState('3');
  const [value, setValue] = useState(60);
  const t = STRINGS[lang];
  const w = say(lang);
  return (
    <>
      <ToggleGroup
        aria-label={t.roughness}
        value={[rough]}
        onValueChange={([next]) => next && setRough(next as string)}
      >
        {['1', '2', '3'].map((level) => (
          <Toggle key={level} value={level}>
            {t.roughness} {level}
          </Toggle>
        ))}
      </ToggleGroup>
      <div className="home__try" data-rough={rough === '3' ? undefined : rough}>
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
        {/* the slider moves the bar, whose spiral rolls along */}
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
    </>
  );
}
