'use client';
import {
  Button,
  Checkbox,
  Input,
  Radio,
  RadioGroup,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Toggle,
  ToggleGroup,
} from '@tegaki-ui/react';
import { useState } from 'react';
import { say } from '../lib/demo-words';
import { STRINGS, type Lang } from '../lib/i18n';

/** A few components to play with on the home page, at the roughness picked above them. */
export function HomeTry({ lang }: { lang: Lang }) {
  const [rough, setRough] = useState('3');
  const t = STRINGS[lang];
  const w = say(lang);
  return (
    <>
      <div className="home__bar">
        <h2>{t.components}</h2>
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
      </div>
      <div className="home__try" data-rough={rough === '3' ? undefined : rough}>
        <div>
          <Input aria-label={w('Email')} placeholder={w('Email')} />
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
          <div className="home__actions">
            <Button variant="primary">{w('Save')}</Button>
            <Button>{w('Cancel')}</Button>
          </div>
        </div>
        <div>
          <RadioGroup aria-label={w('Plan')} defaultValue="Free">
            {['Free', 'Plus'].map((plan) => (
              <label key={plan} className="home__choice">
                <Radio value={plan} /> {w(plan)}
              </label>
            ))}
          </RadioGroup>
          <label className="home__choice">
            <Checkbox defaultChecked /> {w('Accept terms')}
          </label>
          <label className="home__choice">
            <Switch defaultChecked /> {w('Notifications')}
          </label>
        </div>
        <Tabs defaultValue="about">
          <TabsList>
            <TabsTrigger value="about">{w('About')}</TabsTrigger>
            <TabsTrigger value="stalls">{w('Stalls')}</TabsTrigger>
          </TabsList>
          <TabsContent value="about">{w('Saturday 2pm')}</TabsContent>
          <TabsContent value="stalls">{w('Twenty stalls')}</TabsContent>
        </Tabs>
      </div>
    </>
  );
}
