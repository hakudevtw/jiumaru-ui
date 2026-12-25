import { createToastManager } from '@jiumaru-ui/react';
import { isLang, STRINGS } from './i18n';

/** Shown by the Toaster in site-toaster.tsx. */
export const siteToast = createToastManager();

const filler = (text: string) => (event: ClipboardEvent) => {
  event.clipboardData?.setData('text/plain', text);
  event.preventDefault();
};

/** The older way, for a browser that refuses the clipboard API or a page not on https. */
function copyByCommand(text: string) {
  const fill = filler(text);
  document.addEventListener('copy', fill);
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.removeEventListener('copy', fill);
  }
}

let forget: (() => void) | undefined;

/** Until something else is selected, the keys copy `text`, whatever the selected words are. */
function fillNextCopy(text: string) {
  forget?.();
  const fill = filler(text);
  const selected = String(getSelection());
  const moved = () => {
    if (String(getSelection()) !== selected) forget?.();
  };
  document.addEventListener('copy', fill);
  document.addEventListener('selectionchange', moved);
  forget = () => {
    document.removeEventListener('copy', fill);
    document.removeEventListener('selectionchange', moved);
    forget = undefined;
  };
}

/**
 * Copies, and answers whether it did. When it could not, `source`, the element showing the text or
 * naming it, is left selected and a toast says which keys to press.
 */
export async function copyText(text: string, source: Element) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // on to the other ways
  }
  // Safari only runs the command with something selected
  getSelection()?.selectAllChildren(source);
  if (copyByCommand(text)) {
    getSelection()?.removeAllRanges();
    return true;
  }
  fillNextCopy(text);
  const { lang } = document.documentElement;
  const t = STRINGS[isLang(lang) ? lang : 'en'];
  const keys = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘C' : 'Ctrl C';
  siteToast.add({
    // one id, so pressing again does not pile them up
    id: 'copy-failed',
    type: 'error',
    title: t.copyFailed,
    description: t.copySelected(keys),
    timeout: 6000,
  });
  return false;
}
