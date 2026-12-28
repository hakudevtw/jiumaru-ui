'use client';

import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { drawer } from './kinds';
import { Mermaid } from './mermaid';

/** The source as Mermaid itself would read it from an element: `<br>` kept, entities decoded. */
const source = (element: Element) => {
  const area = document.createElement('textarea');
  area.innerHTML = element.innerHTML.replace(/<br\s*\/?>/gi, '&lt;br/&gt;');
  return area.value.trim();
};

/**
 * Draws every matching Mermaid block on the page. The kinds there is a hand-drawn version of get it; the
 * rest are left to Mermaid's own renderer. Call it again after adding blocks. `data-emphasis="color"` on
 * a block is the component's `emphasis`.
 */
export async function drawMermaid(selector = '.mermaid') {
  const { default: mermaid } = await import('mermaid');
  // otherwise Mermaid draws the same blocks over ours once the page has loaded
  mermaid.initialize({ startOnLoad: false });
  const others: HTMLElement[] = [];
  for (const element of document.querySelectorAll<HTMLElement>(selector)) {
    if (element.dataset.processed) continue;
    const code = source(element);
    let type = '';
    try {
      type = mermaid.detectType(code);
    } catch {
      // not a diagram Mermaid knows: it says so itself below
    }
    if (!drawer(type)) {
      others.push(element);
      continue;
    }
    element.dataset.processed = 'true';
    const host = document.createElement('div');
    element.replaceWith(host);
    createRoot(host).render(
      createElement(Mermaid, {
        code,
        emphasis: element.dataset.emphasis === 'color' ? 'color' : 'double',
        'aria-label': element.getAttribute('aria-label') ?? 'Diagram',
      }),
    );
  }
  if (others.length) await mermaid.run({ nodes: others });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', () => void drawMermaid());
  else void drawMermaid();
}
