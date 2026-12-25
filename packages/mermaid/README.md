# @jiumaru-ui/mermaid

Mermaid flowcharts drawn by hand, for React. Not on npm yet.

```tsx
import { Mermaid } from '@jiumaru-ui/mermaid';

<Mermaid
  aria-label="How an order is handled"
  code={`flowchart TD
  A[Order] --> B[Ship]`}
/>;
```

Already using Mermaid? One import draws the flowcharts in your `.mermaid` blocks; other kinds keep
Mermaid's own look. It needs a bundler and React.

```ts
import '@jiumaru-ui/mermaid/auto';
```

Free for any use with the credit line "JIUMARU UI, drawings by jiumaru, code by maomaru". See LICENSE.
