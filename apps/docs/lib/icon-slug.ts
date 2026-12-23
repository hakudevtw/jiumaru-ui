/** `ArrowUpDownIcon` → `arrow-up-down` */
export const iconSlug = (name: string) =>
  name
    .replace(/Icon$/, '')
    .replace(/([a-z])([A-Z0-9])/g, '$1-$2')
    .toLowerCase();
