import { defineConfig } from 'vite-plus';

const ignorePatterns = ['playground/**', 'packages/core/assets/**', '**/next-env.d.ts'];

export default defineConfig({
  lint: { ignorePatterns, options: { typeAware: true, typeCheck: true } },
  fmt: { ignorePatterns, singleQuote: true },
});
