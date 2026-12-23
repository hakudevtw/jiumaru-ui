'use client';
import {
  BellIcon,
  CopyIcon,
  HeartIcon,
  PencilIcon,
  SmileIcon,
  StarIcon,
  Trash2Icon,
} from '@jiumaru-ui/icons';
import {
  Button,
  Checkbox,
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  NumberField,
  Progress,
  Slider,
  Switch,
  Tape,
  Toaster,
  ToastProvider,
  Toggle,
  ToggleGroup,
  useToast,
} from '@jiumaru-ui/react';
import { useEffect, useState } from 'react';
import { say } from '../lib/demo-words';
import type { Lang } from '../lib/i18n';

/** Loads for a moment, then says so in a toast. */
function Buttons({ lang }: { lang: Lang }) {
  const w = say(lang);
  const toast = useToast();
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    if (!saving) return;
    const timer = setTimeout(() => {
      setSaving(false);
      toast.add({ title: w('Saved'), description: w('Swipe to close') });
    }, 1500);
    return () => clearTimeout(timer);
    // only a press starts the wait
  }, [saving]);
  return (
    <>
      <Button variant="primary" loading={saving} onClick={() => setSaving(true)}>
        {w('Save')}
      </Button>
      <Button
        onClick={() =>
          toast.add({
            title: w('Just so you know'),
            description: w('You are about to see the cutest component library in the world'),
          })
        }
      >
        <BellIcon /> {w('Show toast')}
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="secondary" />}>
          {w('Menu')}
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuItem>
            <PencilIcon /> {w('Rename')}
          </DropdownMenuItem>
          <DropdownMenuItem>
            <CopyIcon /> {w('Duplicate')}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">
            <Trash2Icon /> {w('Delete')}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}

/** The same stops as on the Progress page, one after another. */
const STOPS = [0, 25, 60, 100];

/** Fills up by itself, then starts again from empty. */
function Uploading({ label }: { label: string }) {
  const [step, setStep] = useState(2);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setStep((now) => now + 1), 1500);
    return () => clearInterval(timer);
  }, []);
  // a new key each round, so it empties at once instead of sliding back
  const round = Math.floor(step / STOPS.length);
  return <Progress key={round} value={STOPS[step % STOPS.length]} aria-label={label} />;
}

/** Components to play with on the home page. */
export function HomeTry({ lang }: { lang: Lang }) {
  const [value, setValue] = useState(60);
  const w = say(lang);
  // the slider also redraws everything here: the further right, the rougher
  const rough = value < 34 ? 1 : value < 67 ? 2 : undefined;
  return (
    <div className="home__try" data-rough={rough}>
      <div className="row home__buttons">
        <ToastProvider>
          <Buttons lang={lang} />
          <Toaster closeLabel={w('Close')} />
        </ToastProvider>
      </div>
      <div className="row">
        <ToggleGroup multiple aria-label="Icon" defaultValue={['heart']}>
          <Toggle value="heart" aria-label="heart">
            <HeartIcon />
          </Toggle>
          <Toggle value="star" aria-label="star">
            <StarIcon />
          </Toggle>
          <Toggle value="smile" aria-label="smile">
            <SmileIcon />
          </Toggle>
        </ToggleGroup>
        <div className="home__tapes">
          <Tape variant={1} />
          <Tape variant={2} />
          <Tape variant={3} />
        </div>
        <NumberField
          aria-label={w('Quantity')}
          decrementLabel={w('Decrease')}
          incrementLabel={w('Increase')}
          defaultValue={1}
          min={0}
          max={10}
        />
      </div>
      <div className="row">
        <label className="home__choice">
          <Switch defaultChecked /> {w('Notifications')}
        </label>
        <label className="home__choice">
          <Switch /> {w('Airplane mode')}
        </label>
        <label className="home__choice">
          <Checkbox defaultChecked /> {w('Remind me')}
        </label>
      </div>
      <div className="home__pair">
        <Slider
          value={value}
          onValueChange={(next) => setValue(typeof next === 'number' ? next : next[0])}
          aria-label={w('Volume')}
        />
        <Uploading label={w('Upload')} />
      </div>
      <Collapsible>
        <CollapsibleTrigger>{w('Order #4189')}</CollapsibleTrigger>
        <CollapsiblePanel>{w('2 stickers, 1 postcard')}</CollapsiblePanel>
      </Collapsible>
    </div>
  );
}
