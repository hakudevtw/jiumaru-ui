import '@tegaki-ui/core/tokens.css';
import '@tegaki-ui/core/focus.css';
import '@tegaki-ui/core/checkbox.css';
import '@tegaki-ui/core/radio.css';
import '@tegaki-ui/core/switch.css';
import '@tegaki-ui/core/arrow.css';
import '@tegaki-ui/core/select.css';
import '@tegaki-ui/core/accordion.css';
import '@tegaki-ui/core/spark.css';
import '@tegaki-ui/core/close.css';
import '@tegaki-ui/core/button.css';
import '@tegaki-ui/core/input.css';
import '@tegaki-ui/core/field.css';
import '@tegaki-ui/core/card.css';
import '@tegaki-ui/core/separator.css';
import '@tegaki-ui/core/badge.css';
import '@tegaki-ui/core/avatar.css';
import '@tegaki-ui/core/sticky-note.css';
import '@tegaki-ui/core/tape.css';
import '@tegaki-ui/core/tooltip.css';
import '@tegaki-ui/core/progress.css';
import '@tegaki-ui/core/slider.css';
import '@tegaki-ui/core/popover.css';
import '@tegaki-ui/core/dropdown-menu.css';
import '@tegaki-ui/core/breadcrumb.css';
import '@tegaki-ui/core/pagination.css';
import '@tegaki-ui/core/toggle.css';
import '@tegaki-ui/core/table.css';
import '@tegaki-ui/core/selected.css';
import '@tegaki-ui/core/tabs.css';
import '@tegaki-ui/core/skeleton.css';
import '@tegaki-ui/core/alert-dialog.css';
import '@tegaki-ui/core/toast.css';
import '@tegaki-ui/core/dialog.css';
import '@tegaki-ui/core/combobox.css';
import '@tegaki-ui/core/drawer.css';
import '../globals.css';
import { notFound } from 'next/navigation';
import { SiteHeader } from '../../components/site-header';
import { isLang, LANGS } from '../../lib/i18n';

export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export const dynamicParams = false;
export const metadata = { title: { default: 'tegaki-ui', template: '%s · tegaki-ui' } };

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        {/* the site's choice of faces; the library itself loads no font */}
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=LXGW+WenKai+Mono+TC:wght@400;700&family=LXGW+WenKai+TC:wght@400;700&family=Klee+One:wght@400;600&family=Shantell+Sans:wght@400;700&display=swap"
        />
      </head>
      <body>
        <SiteHeader lang={lang} />
        {children}
      </body>
    </html>
  );
}
