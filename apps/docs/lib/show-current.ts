/** Scrolls a list of pages to the one being read, if it is out of sight; the page stays put. */
export function showCurrent(list: HTMLElement | null) {
  const link = list?.querySelector('a[aria-current="page"]');
  let box = link?.parentElement;
  while (box && !/auto|scroll/.test(getComputedStyle(box).overflowY)) box = box.parentElement;
  if (!link || !box) return;
  const at = link.getBoundingClientRect();
  const view = box.getBoundingClientRect();
  // the foot of the menu lies over the end of its list
  if (at.top >= view.top && at.bottom <= view.bottom - 90) return;
  box.scrollTop += at.top - view.top - (box.clientHeight - at.height) / 2;
}
