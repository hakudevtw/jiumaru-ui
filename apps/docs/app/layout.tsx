import '@tegaki-ui/core/tokens.css';
import '@tegaki-ui/core/button.css';
import '@tegaki-ui/core/input.css';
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
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
