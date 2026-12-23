import {
  BellIcon,
  BookmarkIcon,
  CalendarIcon,
  CameraIcon,
  CloudIcon,
  FlagIcon,
  FolderIcon,
  GiftIcon,
  GlobeIcon,
  HeartIcon,
  HouseIcon,
  KeyIcon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  MoonIcon,
  MusicIcon,
  PencilIcon,
  PigIcon,
  RabbitIcon,
  ShoppingBagIcon,
  SmileIcon,
  SparklesIcon,
  StarIcon,
  SunIcon,
  TagIcon,
  ZapIcon,
} from '@jiumaru-ui/icons';
import { Card, Tape } from '@jiumaru-ui/react';

const ROWS = [
  [
    RabbitIcon,
    HeartIcon,
    CameraIcon,
    SunIcon,
    MailIcon,
    StarIcon,
    KeyIcon,
    CloudIcon,
    BookmarkIcon,
  ],
  [
    PigIcon,
    GiftIcon,
    MoonIcon,
    HouseIcon,
    SparklesIcon,
    PencilIcon,
    GlobeIcon,
    TagIcon,
    CalendarIcon,
  ],
  [
    SmileIcon,
    MusicIcon,
    ZapIcon,
    ShoppingBagIcon,
    BellIcon,
    FlagIcon,
    MessageCircleIcon,
    MapPinIcon,
    FolderIcon,
  ],
];

/** Three rows of icons drifting left, right and left. Rests under the pointer. */
export function HomeIcons() {
  return (
    <Card className="home__icons" aria-hidden="true">
      <Tape position="top" />
      {ROWS.map((row, r) => (
        <div key={r} className="home__icon-window">
          <div className="home__icon-row">
            {row.map((Icon, i) => (
              <span key={i}>
                <Icon id={`home-icon-${r}-${i}`} />
              </span>
            ))}
            {/* the same nine again, so the loop has no seam; they point at the first ones */}
            {row.map((_, i) => (
              <span key={`again-${i}`}>
                <svg width="1em" height="1em" fill="currentColor">
                  <use href={`#home-icon-${r}-${i}`} />
                </svg>
              </span>
            ))}
          </div>
        </div>
      ))}
    </Card>
  );
}
