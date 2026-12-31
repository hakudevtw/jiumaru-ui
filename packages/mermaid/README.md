# @jiumaru-ui/mermaid

Mermaid diagrams drawn by hand, for React. A draft: every Mermaid diagram
type has a version, covering its common syntax.

Needs React 19, and Node 20 or later (from `mermaid` itself).

```tsx
import { Mermaid } from '@jiumaru-ui/mermaid';

<Mermaid
  aria-label="How an order is handled"
  code={`flowchart TD
  A[Order] --> B[Ship]`}
/>;
```

Already using Mermaid? One import draws those kinds in your `.mermaid` blocks; the rest keep
Mermaid's own look. It needs a bundler and React.

```ts
import '@jiumaru-ui/mermaid/auto';
```

Free for any use with the credit line "JIUMARU UI, drawings by Jiumaru, code by Maomaru". See LICENSE.
