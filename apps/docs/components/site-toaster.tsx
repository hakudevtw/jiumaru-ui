'use client';
import { Toaster, ToastProvider } from '@jiumaru-ui/react';
import { siteToast } from '../lib/copy';

/** Where the site itself says something from any page. */
export function SiteToaster() {
  return (
    <ToastProvider toastManager={siteToast}>
      <Toaster rich />
    </ToastProvider>
  );
}
