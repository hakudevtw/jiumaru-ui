import { Button, Input, Label, Textarea } from '@tegaki-ui/react';
import { ThemePanel } from '../components/theme-panel';

const VARIANTS = [
  ['primary', '主要按鈕'],
  ['outline', '外框'],
  ['secondary', '次要'],
  ['destructive', '刪除'],
  ['ghost', '幽靈'],
  ['link', '連結'],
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
          <div className="row">
            {VARIANTS.slice(0, 3).flatMap(([variant]) =>
              (['sm', 'default', 'lg'] as const).map((size) => (
                <Button key={variant + size} variant={variant} size={size} rough={rough}>
                  {{ sm: '小', default: '中', lg: '大' }[size]}按鈕
                </Button>
              )),
            )}
          </div>
          <div className="fields">
            <Label htmlFor={`email-${rough}`}>電子郵件</Label>
            <Input id={`email-${rough}`} type="email" placeholder="you@example.com" rough={rough} />
            <Label htmlFor={`bio-${rough}`}>自我介紹</Label>
            <Textarea id={`bio-${rough}`} placeholder="寫點什麼" rough={rough} />
          </div>
        </section>
      ))}
    </main>
  );
}
