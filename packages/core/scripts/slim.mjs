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
