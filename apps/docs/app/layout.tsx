import '@tegaki-ui/core/tokens.css';
import '@tegaki-ui/core/button.css';
import '@tegaki-ui/core/input.css';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
