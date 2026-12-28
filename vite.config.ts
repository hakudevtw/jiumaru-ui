import { defineConfig } from 'vite-plus';

const ignorePatterns = [
  'packages/*/assets/**',
  'packages/icons/src/{index,thin,thick}.ts',
  '**/next-env.d.ts',
  // skills copied from elsewhere, kept as they came
  '.claude/skills/{content-strategy,humanizer,modern-web-guidance,seo-audit,speak-human-tw,yomiyasu,korean-humanizer}/**',
];

export default defineConfig({
  lint: { ignorePatterns, options: { typeAware: true, typeCheck: true } },
  fmt: { ignorePatterns, singleQuote: true },
});
