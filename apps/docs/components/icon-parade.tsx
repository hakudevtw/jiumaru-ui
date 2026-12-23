import {
  BellIcon,
  CakeIcon,
  CameraIcon,
  CloudIcon,
  CoffeeIcon,
  FlagIcon,
  GiftIcon,
  HeartIcon,
  HouseIcon,
  KeyIcon,
  LightbulbIcon,
  MailIcon,
  MoonIcon,
  MusicIcon,
  PaletteIcon,
  PencilIcon,
  PigIcon,
  RabbitIcon,
  ShoppingBagIcon,
  SmileIcon,
  SparklesIcon,
  StarIcon,
  SunIcon,
  ThumbsUpIcon,
} from '@jiumaru-ui/icons';

// enough of them to be wider than a very wide screen
const ICONS = [
  RabbitIcon,
  CoffeeIcon,
  StarIcon,
  CameraIcon,
  HeartIcon,
  PencilIcon,
  SunIcon,
  GiftIcon,
  MusicIcon,
  PigIcon,
  CloudIcon,
  CakeIcon,
  KeyIcon,
  SmileIcon,
  PaletteIcon,
  MailIcon,
  MoonIcon,
  HouseIcon,
  SparklesIcon,
  ShoppingBagIcon,
  LightbulbIcon,
  FlagIcon,
  ThumbsUpIcon,
  BellIcon,
];

/** Big pale icons waddling across the first screen from left to right, behind the mascot. */
export function IconParade() {
  return (
    <div className="parade" aria-hidden="true">
      <div className="parade__row">
        {ICONS.map((Icon, i) => (
          <span key={i}>
            <Icon id={`parade-icon-${i}`} />
          </span>
        ))}
        {/* the same ones again, so the loop has no seam; they point at the first ones */}
        {ICONS.map((_, i) => (
          <span key={`again-${i}`}>
            <svg width="1em" height="1em" fill="currentColor">
              <use href={`#parade-icon-${i}`} />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
