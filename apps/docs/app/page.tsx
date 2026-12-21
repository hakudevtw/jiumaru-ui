import { Button } from '@tegaki-ui/react';
import { ThemePanel } from '../components/theme-panel';

const VARIANTS = [
  ['primary', '主要按鈕'],
  ['outline', '外框'],
  ['secondary', '次要'],
] as const;

export default function Page() {
  return (
    <main>
      <h1>tegaki-ui</h1>
      <ThemePanel />
      {([1, 2, 3] as const).map((rough) => (
        <section key={rough}>
          <h2>粗糙度 {rough}</h2>
          <div className="row">
            {VARIANTS.map(([variant, label]) => (
              <Button key={variant} variant={variant} rough={rough}>
                {label}
              </Button>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
