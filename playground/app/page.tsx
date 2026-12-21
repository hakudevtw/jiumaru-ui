import { Button } from '../components/Button';
import { ThemePanel } from '../components/ThemePanel';

const VARIANTS = [['primary', '主要按鈕'], ['outline', '外框'], ['secondary', '次要']] as const;

export default function Page() {
  return (
    <main>
      <ThemePanel />
      {([1, 2, 3] as const).map((rough) => (
        <section key={rough}>
          <h2>粗糙度 {rough}</h2>
          <div className="row">
            {VARIANTS.map(([v, label]) => <Button key={v} variant={v} rough={rough}>{label}</Button>)}
            <Button variant="primary" rough={rough} disabled>不能按</Button>
          </div>
        </section>
      ))}
      <h2>不同寬度</h2>
      <div className="row">
        {VARIANTS.map(([v]) => <Button key={v} variant={v}>好</Button>)}
        {VARIANTS.map(([v]) => <Button key={`w-${v}`} variant={v}>這是一顆文字很長很長很長的按鈕</Button>)}
      </div>
    </main>
  );
}
