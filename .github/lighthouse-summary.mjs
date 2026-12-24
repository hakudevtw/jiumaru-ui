// The middle run of each page, as a Markdown table. Reads what `lhci upload` wrote.
import { readFileSync } from 'node:fs';

const read = (path) => JSON.parse(readFileSync(path, 'utf8'));
const metrics = [
  'first-contentful-paint',
  'largest-contentful-paint',
  'total-blocking-time',
  'cumulative-layout-shift',
];

console.log('| page | score | FCP | LCP | TBT | CLS |');
console.log('| --- | --- | --- | --- | --- | --- |');
for (const run of read('lighthouse-report/manifest.json').filter((r) => r.isRepresentativeRun)) {
  const { audits } = read(run.jsonPath);
  const values = metrics.map((name) => audits[name].displayValue);
  const score = Math.round(run.summary.performance * 100);
  console.log(`| ${new URL(run.url).pathname} | ${score} | ${values.join(' | ')} |`);
}
