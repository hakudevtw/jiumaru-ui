import type { Say } from './demo-words';

const COFFEE = [
  [12, 141],
  [15, 132],
  [18, 108],
  [21, 99],
  [25, 72],
  [29, 54],
  [32, 45],
];
const JUICE = [
  [13, 12],
  [17, 51],
  [20, 63],
  [24, 93],
  [27, 114],
  [30, 123],
  [33, 138],
];

/** Cups sold by the temperature of the day, two drinks, for the scatter charts that show groups. */
export const drinksByDay = (t: Say) =>
  (
    [
      ['Coffee', COFFEE],
      ['Juice', JUICE],
    ] as const
  ).flatMap(([drink, days]) =>
    days.map(([temperature, cups]) => ({ temperature, cups, drink: t(drink) })),
  );
