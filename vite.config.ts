import { defineConfig } from 'vite-plus';

const ignorePatterns = [
  'playground/**',
  'packages/*/assets/**',
  'packages/icons/src/{index,thin,thick}.ts',
  '**/next-env.d.ts',
];

export default defineConfig({
  lint: { ignorePatterns, options: { typeAware: true, typeCheck: true } },
  fmt: { ignorePatterns, singleQuote: true },
});
