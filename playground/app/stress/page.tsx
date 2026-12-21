import { Button } from '../../components/Button';

const V = ['primary', 'outline', 'secondary'] as const;

export default function Stress() {
  return (
    <div className="row">
      {Array.from({ length: 200 }, (_, i) => <Button key={i} variant={V[i % 3]}>按鈕 {i + 1}</Button>)}
    </div>
  );
}
