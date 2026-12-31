# @jiumaru-ui/chart

Hand-drawn charts for React: bar, line, area, scatter, pie, donut, radial and sparkline.

Needs React 19.

```tsx
import { BarChart } from '@jiumaru-ui/chart';
import '@jiumaru-ui/core/tokens.css';

<BarChart
  aria-label="Orders by month"
  data={[
    { month: 'Jan', orders: 3 },
    { month: 'Feb', orders: 7 },
  ]}
  x="month"
  series={[{ key: 'orders', label: 'Orders' }]}
/>;
```

The components import their own CSS, so it needs a bundler.

Free for any use with the credit line "JIUMARU UI, drawings by jiumaru, code by maomaru". See LICENSE.
