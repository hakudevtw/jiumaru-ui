'use client';
import {
  BellIcon,
  CopyIcon,
  HeartIcon,
  PencilIcon,
  SaveIcon,
  SmileIcon,
  StarIcon,
  Trash2Icon,
} from '@tegaki-ui/icons';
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
  Radio,
  RadioGroup,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Slider,
  Switch,
  Toaster,
  ToastProvider,
  Toggle,
  ToggleGroup,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  useToast,
} from '@tegaki-ui/react';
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
          toast.add({ title: w('Heads up'), description: w('The market opens at 2pm') })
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
      <Tooltip>
        <TooltipTrigger render={<Button aria-label={w('Save')} />}>
          <SaveIcon />
        </TooltipTrigger>
        <TooltipContent>{w('Save to the cloud')}</TooltipContent>
      </Tooltip>
    </>
  );
}

/** Components to play with on the home page. */
export function HomeTry({ lang }: { lang: Lang }) {
  const [value, setValue] = useState(60);
  const w = say(lang);
  // the slider also redraws everything here: the further right, the rougher
  const rough = value < 34 ? 1 : value < 67 ? 2 : undefined;
  return (
    <div className="home__try" data-rough={rough}>
      <div className="row">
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
        <label className="home__choice">
          <Checkbox /> {w('Accept terms')}
        </label>
      </div>
      <RadioGroup className="row" aria-label={w('Plan')} defaultValue="Free">
        {['Free', 'Plus', 'Team'].map((plan) => (
          <label key={plan} className="home__choice">
            <Radio value={plan} /> {w(plan)}
          </label>
        ))}
      </RadioGroup>
      <div className="home__pair">
        <Slider
          value={value}
          onValueChange={(next) => setValue(typeof next === 'number' ? next : next[0])}
          aria-label={w('Upload')}
        />
        <Progress value={value} aria-label={w('Upload')} />
      </div>
      <div className="home__pair">
        <Collapsible>
          <CollapsibleTrigger>{w('Order #4189')}</CollapsibleTrigger>
          <CollapsiblePanel>{w('2 stickers, 1 postcard')}</CollapsiblePanel>
        </Collapsible>
        <Select>
          <SelectTrigger placeholder={w('Pick a fruit')} aria-label={w('Fruit')} />
          <SelectContent>
            {['Apple', 'Banana', 'Grape'].map((fruit) => (
              <SelectItem key={fruit} value={fruit}>
                {w(fruit)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
