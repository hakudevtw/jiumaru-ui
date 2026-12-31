// tells components/route-progress.tsx that a page has been asked for: a link, the search, or the
// browser's back and forward
export function onRouterTransitionStart(url: string) {
  const detail = new URL(url, location.href).pathname;
  // Next calls this inside the transition, where React would hold the bar back until the page is here
  setTimeout(() => window.dispatchEvent(new CustomEvent('route-start', { detail })));
}
