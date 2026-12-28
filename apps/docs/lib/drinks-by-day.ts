import type { Say } from './demo-words';

const COFFEE = [
  [12, 42],
  [15, 45],
  [18, 36],
  [21, 33],
  [25, 24],
  [29, 18],
  [32, 15],
];
const JUICE = [
  [13, 12],
  [17, 17],
  [20, 21],
  [24, 31],
  [27, 38],
  [30, 41],
  [33, 47],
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
