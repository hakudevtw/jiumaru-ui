// The traced SVGs carry ~160 coordinate units per CSS px; redraw them on a 6 units/px grid.
// Don't add svgo's convertPathData on top: at integer precision it bends the curves.
import svgpath from 'svgpath';

const UNITS_PER_PX = 6;
const ART_UNITS_PER_PX = 16; // viewBox 2256 = 141px

export function slim(source) {
  const [, , , vbW, vbH] = source.match(/viewBox="([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+)"/);
  const k = UNITS_PER_PX / ART_UNITS_PER_PX;
  const layers = [
    ...source.matchAll(
      /<g transform="translate\(0\.0+,([\d.]+)\) scale\(([\d.]+),-[\d.]+\)"([^>]*)>([\s\S]*?)<\/g>/g,
    ),
  ].map(([, ty, s, attrs, body]) => ({
    cls: attrs.match(/class="(\w+)"/)?.[1],
    d: [...body.matchAll(/<path d="([^"]+)"/g)]
      .map(([, p]) => svgpath(p).scale(+s, -s).translate(0, +ty).scale(k).round(0).rel().toString())
      .join(''),
  }));
  if (!layers.length) throw new Error('no path layers found');
  return { width: vbW * k, height: vbH * k, unitsPerPx: UNITS_PER_PX, layers };
}

// Drops the subpaths that cannot show inside a viewBox. A closed shape whose bounds miss
// the box adds nothing to any point in it, so the cell renders exactly the same.
export function clip(d, x, y, w, h) {
  const subpaths = [];
  svgpath(d)
    .abs()
    .iterate(([command, ...n], _, px, py) => {
      if (command === 'M') subpaths.push({ segments: [], xs: [], ys: [] });
      const path = subpaths.at(-1);
      path.segments.push(command + n.join(' '));
      path.xs.push(px);
      path.ys.push(py);
      if (command === 'H') path.xs.push(n[0]);
      else if (command === 'V') path.ys.push(n[0]);
      else n.forEach((v, i) => (i % 2 ? path.ys : path.xs).push(v));
    });
  return subpaths
    .filter(({ segments, xs, ys }) => {
      // the first point reported for a move is where the previous subpath ended
      const [, ...restX] = xs;
      const [, ...restY] = ys;
      return (
        segments.length > 1 &&
        Math.max(...restX) >= x &&
        Math.min(...restX) <= x + w &&
        Math.max(...restY) >= y &&
        Math.min(...restY) <= y + h
      );
    })
    .map(({ segments }) => svgpath(segments.join('')).rel().toString())
    .join('');
}
