/** The diagrams that show amounts. Pie and XY are her charts; the rest are boxes and lines. */
import { BarChart, LineChart, PieChart } from '@jiumaru-ui/chart';
import { flow, type Diagram } from './diagram';
import { words, type FlowModel, type Line, type Placed, type Point, hue } from './layout';

const empty = (width = 0, height = 0): Placed => ({
  width,
  height,
  nodes: {},
  groups: [],
  lines: [],
  heads: [],
  labels: [],
});

const join = (a: Point, b: Point, stroke = 'normal'): Line => ({
  x: a.x,
  y: a.y,
  length: Math.hypot(b.x - a.x, b.y - a.y),
  angle: Math.atan2(b.y - a.y, b.x - a.x),
  stroke,
});

/** A diagram drawn by a component of its own, with nothing to measure first. */
const ready = (title: string | undefined, chart: Diagram['chart'], text: string[]): Diagram => ({
  title,
  chart,
  text,
  nodes: [],
  place: () => empty(),
});

type Pie = { title?: string; sections: { label: string; value: number }[] };

export const pie = (model: Pie): Diagram =>
  ready(
    model.title,
    <PieChart data={model.sections} name="label" value="value" aria-label={model.title ?? 'pie'} />,
    model.sections.map((s) => `${s.label}: ${s.value}`),
  );

type Xy = {
  title?: string;
  xAxis: { categories?: string[] };
  plots: { kind: string; name: string; values: number[] }[];
};

export const xy = (model: Xy): Diagram => {
  const names = model.plots.map((plot, i) => plot.name || `${plot.kind} ${i + 1}`);
  const count = Math.max(...model.plots.map((plot) => plot.values.length));
  const data = Array.from({ length: count }, (_, i) => ({
    x: model.xAxis.categories?.[i] ?? String(i + 1),
    ...Object.fromEntries(model.plots.map((plot, j) => [`v${j}`, plot.values[i]])),
  })) as Record<string, string | number>[];
  const series = (kind: string) =>
    model.plots.flatMap((plot, i) =>
      plot.kind === kind ? [{ key: `v${i}`, label: names[i] }] : [],
    );
  const bars = series('bar');
  const lines = series('line');
  const label = model.title ?? 'chart';
  return ready(
    model.title,
    <>
      {bars.length > 0 && (
        <BarChart data={data} x="x" series={bars} lines={lines} aria-label={label} />
      )}
      {!bars.length && lines.length > 0 && (
        <LineChart data={data} x="x" series={lines} aria-label={label} />
      )}
    </>,
    data.map((row) => Object.values(row).join(', ')),
  );
};

type Words = { text: string };
type Quadrant = {
  title?: string;
  quadrants: (Words | null)[];
  points: { label: Words; x: string; y: string }[];
  xAxis: { start?: Words | null; end?: Words | null };
  yAxis: { start?: Words | null; end?: Words | null };
};

export const quadrant = (model: Quadrant): Diagram => {
  const side = 180;
  const ends = [model.xAxis.start, model.xAxis.end, model.yAxis.start, model.yAxis.end];
  return {
    title: model.title,
    nodes: [
      ...ends.map((end, i) => ({ id: `a${i}`, text: end?.text ?? ' ', kind: 'bare' as const })),
      ...model.points.flatMap((p, i) => [
        { id: `d${i}`, text: '', kind: 'start' as const },
        { id: `p${i}`, text: p.label.text, kind: 'bare' as const },
      ]),
    ],
    text: model.points.map((p) => `${p.label.text}: ${p.x}, ${p.y}`),
    place: (sizes) => {
      const placed = empty(side * 2 + 24, side * 2 + 80);
      // Mermaid counts them anticlockwise from the top right
      [1, 0, 0, 1].forEach((col, i) => {
        const row = i < 2 ? 0 : 1;
        placed.groups.push({
          x: 12 + col * side,
          y: 28 + row * side,
          width: side,
          height: side,
          title: model.quadrants[i]?.text ?? '',
        });
      });
      const put = (id: string, x: number, y: number) => {
        placed.nodes[id] = { ...sizes[id], x, y };
      };
      const under = 36 + side * 2;
      put('a0', 12, under);
      put('a1', 12 + side * 2 - sizes.a1.width, under);
      put('a2', 12, under + 20);
      put('a3', 12, 0);
      model.points.forEach((p, i) => {
        const x = 12 + Number(p.x) * side * 2;
        const y = 28 + (1 - Number(p.y)) * side * 2;
        put(`d${i}`, x - 12, y - 12);
        put(`p${i}`, x + 8, y - sizes[`p${i}`].height / 2);
      });
      return placed;
    },
  };
};

type Leaf = { name: string; value?: number; children?: Leaf[] };

const total = (leaf: Leaf): number =>
  leaf.value ?? (leaf.children ?? []).reduce((sum, child) => sum + total(child), 0);

export const treemap = (model: { title?: string; roots: Leaf[] }): Diagram => {
  const nodes: FlowModel['vertices'] = [];
  const text: string[] = [];
  const frames: Placed['groups'] = [];
  const boxes: Record<string, { x: number; y: number; width: number; height: number }> = {};
  // cut each box along its longer side, in proportion
  const cut = (leaves: Leaf[], x: number, y: number, width: number, height: number) => {
    const sum = leaves.reduce((all, leaf) => all + total(leaf), 0) || 1;
    let at = 0;
    for (const leaf of leaves) {
      const part = total(leaf) / sum;
      const across = width >= height;
      const box = across
        ? { x: x + at * width, y, width: part * width - 6, height }
        : { x, y: y + at * height, width, height: part * height - 6 };
      at += part;
      if (leaf.children?.length) {
        frames.push({ ...box, title: leaf.name });
        cut(leaf.children, box.x + 14, box.y + 36, box.width - 22, box.height - 44);
      } else {
        const id = `t${nodes.length}`;
        nodes.push({ id, text: `${leaf.name}\n${total(leaf)}` });
        text.push(`${leaf.name}: ${total(leaf)}`);
        boxes[id] = box;
      }
    }
  };
  cut(model.roots, 0, 0, 520, 320);
  return {
    title: model.title,
    nodes,
    text,
    place: () => {
      const placed = empty(520, 320);
      placed.groups = frames;
      for (const [id, box] of Object.entries(boxes))
        placed.nodes[id] = { ...box, stretch: true, fill: true };
      return placed;
    },
  };
};

type Packet = {
  title?: string;
  bitsPerRow: number;
  fields: { start: number; end: number; label: string }[];
  rows: { field: number; start: number; end: number }[][];
};

export const packet = (model: Packet): Diagram => {
  const parts = model.rows.flat();
  const bit = 576 / model.bitsPerRow;
  return {
    title: model.title,
    nodes: parts.map((part, i) => ({ id: `f${i}`, text: model.fields[part.field].label })),
    text: model.fields.map((f) => `${f.start}-${f.end}: ${f.label}`),
    place: () => {
      const placed = empty(584, model.rows.length * 72 + 4);
      let i = 0;
      model.rows.forEach((row, r) => {
        for (const part of row) {
          const x = (part.start % model.bitsPerRow) * bit + 4;
          const width = (part.end - part.start + 1) * bit;
          placed.nodes[`f${i++}`] = { x, y: r * 72, width, height: 48, stretch: true, fill: true };
          placed.labels.push({ x: x + 12, y: r * 72 + 60, text: String(part.start) });
          placed.labels.push({ x: x + width - 12, y: r * 72 + 60, text: String(part.end) });
        }
      });
      return placed;
    },
  };
};

type Sankey = { title?: string; links: { source: string; target: string; value: number }[] };

export const sankey = (model: Sankey): Diagram =>
  flow({
    direction: 'LR',
    title: model.title,
    vertices: [...new Set(model.links.flatMap((l) => [l.source, l.target]))].map((id) => ({ id })),
    edges: model.links.map((l) => ({ start: l.source, end: l.target, text: String(l.value) })),
    subgraphs: [],
  });

type Radar = {
  title?: string;
  axes: { label: string }[];
  curves: { label: string; entries: { value: number }[] }[];
  options: { max: number | null; min: number };
};

export const radar = (model: Radar): Diagram => {
  const { min } = model.options;
  const max =
    model.options.max ??
    Math.max(...model.curves.flatMap((c) => c.entries.map((entry) => entry.value)));
  const text = model.curves.map(
    (c) =>
      `${c.label}: ${c.entries.map((e, i) => `${model.axes[i]?.label} ${e.value}`).join(', ')}`,
  );
  return {
    title: model.title,
    nodes: [
      ...model.axes.map((axis, i) => ({ id: `x${i}`, text: axis.label, kind: 'bare' as const })),
      // a name for each colour, when there is more than one
      ...(model.curves.length > 1
        ? model.curves.map((c, i) => ({ id: `c${i}`, text: c.label, kind: 'bare' as const }))
        : []),
    ],
    text,
    place: (sizes) => {
      const placed = empty(440, 360);
      const centre = { x: 220, y: 180 };
      const at = (i: number, part: number) => {
        const angle = (i / model.axes.length) * Math.PI * 2 - Math.PI / 2;
        return {
          x: centre.x + Math.cos(angle) * 130 * part,
          y: centre.y + Math.sin(angle) * 130 * part,
        };
      };
      model.axes.forEach((_, i) => {
        const end = at(i, 1);
        const out = at(i, 1.18);
        const size = sizes[`x${i}`];
        placed.nodes[`x${i}`] = { ...size, x: out.x - size.width / 2, y: out.y - size.height / 2 };
        placed.lines.push(join(centre, end, 'dotted'));
      });
      model.curves.forEach((curve, c) => {
        const points = curve.entries.map((e, i) => at(i, (e.value - min) / (max - min || 1)));
        points.forEach((point, i) =>
          placed.lines.push({
            ...join(point, points[(i + 1) % points.length], 'normal'),
            color: hue(c),
          }),
        );
        const name = sizes[`c${c}`];
        if (name) placed.nodes[`c${c}`] = { ...name, x: 8, y: 8 + c * 20, color: hue(c) };
      });
      return placed;
    },
  };
};

type Venn = { title?: string; subsets: { sets: string[]; label?: string }[] };

// her circle is used at the size she drew it, so that its line is as thick as the others
const SET = 234;
/** How far the middles of two sets next to each other are apart. */
const APART = 140;

export const venn = (model: Venn): Diagram => {
  const sets = model.subsets.filter((s) => s.sets.length === 1);
  const overlaps = model.subsets.filter((s) => s.sets.length > 1 && s.label);
  // two sets side by side, more of them around a middle, the first one on top
  const reach = sets.length > 1 ? APART / 2 / Math.sin(Math.PI / sets.length) : 0;
  const start = sets.length === 2 ? Math.PI : -Math.PI / 2;
  const middles = sets.map((_, i) => {
    const angle = start + (i / sets.length) * Math.PI * 2;
    return { x: Math.cos(angle) * reach, y: Math.sin(angle) * reach, angle };
  });
  const left = Math.min(...middles.map((m) => m.x)) - SET / 2;
  const top = Math.min(...middles.map((m) => m.y)) - SET / 2;
  return {
    title: model.title,
    nodes: [
      ...sets.map((s, i) => ({ id: `s${i}`, text: s.label ?? s.sets[0], kind: 'bare' as const })),
      ...overlaps.map((s, i) => ({ id: `o${i}`, text: s.label, kind: 'bare' as const })),
    ],
    text: model.subsets.map((s) => `${s.sets.join(' ∩ ')}${s.label ? `: ${words(s.label)}` : ''}`),
    place: (sizes) => {
      const placed = empty(
        Math.max(...middles.map((m) => m.x)) + SET / 2 - left,
        Math.max(...middles.map((m) => m.y)) + SET / 2 - top,
      );
      const write = (id: string, at: Point) => {
        const size = sizes[id];
        placed.nodes[id] = {
          ...size,
          x: at.x - left - size.width / 2,
          y: at.y - top - size.height / 2,
        };
      };
      middles.forEach((m, i) => {
        placed.groups.push({
          circle: true,
          color: hue(i),
          x: m.x - left - SET / 2,
          y: m.y - top - SET / 2,
          width: SET,
          height: SET,
          title: '',
        });
        // out where no other set reaches
        const out = sets.length > 1 ? 46 : 0;
        write(`s${i}`, { x: m.x + Math.cos(m.angle) * out, y: m.y + Math.sin(m.angle) * out });
      });
      overlaps.forEach((s, i) => {
        const shared = middles.filter((_, at) => s.sets.includes(sets[at].sets[0]));
        const mean = (of: (m: Point) => number) =>
          shared.reduce((sum, m) => sum + of(m), 0) / (shared.length || 1);
        // what only some sets share lies further out than halfway between them
        const out = shared.length < sets.length ? 2 : 1;
        write(`o${i}`, { x: mean((m) => m.x) * out, y: mean((m) => m.y) * out });
      });
      return placed;
    },
  };
};
