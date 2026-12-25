import { createToastManager } from '@jiumaru-ui/react';
import { isLang, STRINGS } from './i18n';

/** Shown by the Toaster in site-toaster.tsx. */
export const siteToast = createToastManager();

/** The older way, for a browser that refuses the clipboard API or a page not on https. */
function copyByCommand(text: string) {
  const fill = (event: ClipboardEvent) => {
    event.clipboardData?.setData('text/plain', text);
    event.preventDefault();
  };
  document.addEventListener('copy', fill);
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.removeEventListener('copy', fill);
  }
}

/**
 * Copies, and answers whether it did. When it could not, `source`, the element showing the text, is
 * left selected and a toast says which keys to press; without one it says to
 * try later, or to download where there is a button for that.
 */
export async function copyText(
  text: string,
  { source, download }: { source?: Element | null; download?: boolean } = {},
) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // on to the other ways
  }
  // Safari only runs the command with something selected
  if (source) getSelection()?.selectAllChildren(source);
  if (copyByCommand(text)) {
    getSelection()?.removeAllRanges();
    return true;
  }
  const { lang } = document.documentElement;
  const t = STRINGS[isLang(lang) ? lang : 'en'];
  const keys = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘C' : 'Ctrl C';
  siteToast.add({
    // one id, so pressing again does not pile them up
    id: 'copy-failed',
    type: 'error',
    title: t.copyFailed,
    description: source ? t.copySelected(keys) : download ? t.copyDownload : t.copyLater,
    timeout: 6000,
  });
  return false;
}
