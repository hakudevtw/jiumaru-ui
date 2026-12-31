/** Makes a change to the page show as a circle growing from `origin`, where the browser can. */
export function spreadFrom(origin: Element | null, change: () => void) {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return change();
  }
  const box = origin?.getBoundingClientRect();
  const x = box ? box.left + box.width / 2 : innerWidth;
  const y = box ? box.top + box.height / 2 : 0;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  void document.startViewTransition(change).ready.then(
    () => {
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 500, easing: 'ease-out', pseudoElement: '::view-transition-new(root)' },
      );
    },
    // skipped, in a tab that is not showing: the change is made all the same
    () => {},
  );
}
