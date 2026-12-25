import { Separator } from '@jiumaru-ui/react';
import Link from 'next/link';
import type { Lang } from '../lib/i18n';
import { LICENSE_PAGE } from '../lib/license';

export function SiteFooter({ lang }: { lang: Lang }) {
  return (
    <footer className="site-footer">
      <Separator />
      <p>
        <span lang="en">© 2026 jiumaru & maomaru</span>
        <Link href={`/${lang}/license`}>{LICENSE_PAGE[lang].title}</Link>
      </p>
    </footer>
  );
}
