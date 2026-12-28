import type { Say } from './demo-words';

/** Cups sold by the temperature of the day, two drinks, for the scatter charts that show groups:
 * a cloud each with a way it leans, the same numbers every time. */
export const drinksByDay = (t: Say) =>
  Array.from({ length: 70 }, (_, i) => {
    const temperature = 12 + Math.floor(i / 2) * 0.6;
    const luck = ((i * i * 7 + i * 3) % 37) - 18;
    return i % 2
      ? { temperature, cups: Math.round(temperature * 4.6 - 30 + luck), drink: t('Juice') }
      : { temperature, cups: Math.round(175 - temperature * 4.4 + luck), drink: t('Coffee') };
  });
