'use client';
import * as regular from '@tegaki-ui/icons';
import * as thick from '@tegaki-ui/icons/thick';
import * as thin from '@tegaki-ui/icons/thin';
import { Toggle, ToggleGroup } from '@tegaki-ui/react';
import { useState } from 'react';
import { STRINGS, type Lang } from '../lib/i18n';

const WEIGHTS = { thin, regular, thick };
type Weight = keyof typeof WEIGHTS;
type Name = keyof typeof regular;

const SHOWN = 12;
// the first twelve show up first; pressing one brings in another
const NAMES: Name[] = [
  'RabbitIcon',
  'PigIcon',
  'SmileIcon',
  'HeartIcon',
  'StarIcon',
  'HouseIcon',
  'MailIcon',
  'CameraIcon',
  'GiftIcon',
  'MusicIcon',
  'SunIcon',
  'ZapIcon',
  'BellIcon',
  'BookmarkIcon',
  'CalendarIcon',
  'CloudIcon',
  'FlagIcon',
  'FolderIcon',
  'GlobeIcon',
  'KeyIcon',
  'MapPinIcon',
  'MessageCircleIcon',
  'MoonIcon',
  'PencilIcon',
  'ShoppingBagIcon',
  'SparklesIcon',
  'TagIcon',
  'ThumbsUpIcon',
];

/** Icons to play with on the home page: change the weight, press one to swap it. */
export function HomeIcons({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const [weight, setWeight] = useState<Weight>('regular');
  const [shown, setShown] = useState(NAMES.slice(0, SHOWN));
  const swap = (at: number) => {
    const rest = NAMES.filter((name) => !shown.includes(name));
    const next = rest[Math.floor(Math.random() * rest.length)];
    setShown(shown.map((name, i) => (i === at ? next : name)));
  };
  return (
    <>
      <ToggleGroup
        aria-label={t.icons}
        value={[weight]}
        onValueChange={([next]) => next && setWeight(next as Weight)}
      >
        {(Object.keys(WEIGHTS) as Weight[]).map((key) => (
          <Toggle key={key} value={key}>
            {t.weights[key]}
          </Toggle>
        ))}
      </ToggleGroup>
      <div className="home__icons">
        {shown.map((name, i) => {
          const Icon = WEIGHTS[weight][name];
          return (
            <button
              key={i}
              type="button"
              className="home__icon"
              aria-label={t.swapIcon}
              onClick={() => swap(i)}
            >
              <Icon key={name} />
            </button>
          );
        })}
      </div>
    </>
  );
}
