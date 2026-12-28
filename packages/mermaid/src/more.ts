/** The rest: mostly boxes joined by lines, or boxes set out on a grid. */
import { flow, type Diagram } from './diagram';
import {
  cast,
  connect,
  hue,
  endsOf,
  round,
  shapeOf,
  words,
  type FlowModel,
  type Line,
  type Placed,
} from './layout';

type Edge = FlowModel['edges'][number];
type Vertex = FlowModel['vertices'][number];

const graph = (
  title: string | undefined,
  vertices: Vertex[],
  edges: Edge[],
  subgraphs: FlowModel['subgraphs'] = [],
  direction = 'TB',
) => flow({ title, direction, vertices, edges, subgraphs });

const empty = (width = 0, height = 0): Placed => ({
  width,
  height,
  nodes: {},
  groups: [],
  lines: [],
  heads: [],
  labels: [],
});

const across = (x1: number, y: number, x2: number, stroke = 'normal'): Line => ({
  x: x1,
  y,
  length: x2 - x1,
  angle: 0,
  stroke,
});
const down = (x: number, y1: number, y2: number, stroke = 'normal'): Line => ({
  x,
  y: y1,
  length: y2 - y1,
  angle: Math.PI / 2,
  stroke,
});

type Tree = { text: string; children: Tree[] };

/** Anything nested, drawn as a tree growing to the right. */
const tree = (title: string | undefined, roots: Tree[], type = 'arrow_open') => {
  const vertices: Vertex[] = [];
  const edges: Edge[] = [];
  const add = (node: Tree, parent?: string) => {
    const id = `v${vertices.length}`;
    vertices.push({ id, text: node.text });
    if (parent) edges.push({ start: parent, end: id, type });
    node.children.forEach((child) => add(child, id));
  };
  roots.forEach((root) => add(root));
  return graph(title, vertices, edges, [], 'LR');
};

type Named = { name: string; children: Named[] };
export const treeView = (model: { title?: string; roots: Named[] }): Diagram => {
  const turn = (node: Named): Tree => ({ text: node.name, children: node.children.map(turn) });
  return tree(model.title, model.roots.map(turn));
};

type Cause = { text: string; causes: Cause[] };
export const ishikawa = (model: { title?: string; effect: Cause; causes: Cause[] }): Diagram => {
  const turn = (cause: Cause): Tree => ({ text: cause.text, children: cause.causes.map(turn) });
  // the arrows run from each cause to what it leads to
  return tree(
    model.title,
    [{ text: model.effect.text, children: model.causes.map(turn) }],
    'arrow_back',
  );
};

type Value = {
  type: string;
  text?: string;
  value?: unknown;
  members?: { key: string; value: Value }[];
  items?: Value[];
};
export const data = (model: { title?: string; root: Value }): Diagram => {
  const turn = (name: string, value: Value): Tree => {
    const inner = value.members
      ? value.members.map((m) => turn(m.key, m.value))
      : value.items?.map((item, i) => turn(String(i), item));
    if (inner) return { text: name, children: inner };
    return { text: `${name}: ${value.text ?? String(value.value)}`, children: [] };
  };
  return tree(model.title, [turn('{ }', model.root)]);
};

type Rule = {
  type: string;
  value?: string;
  name?: string;
  elements?: Rule[];
  alternatives?: Rule[];
  element?: Rule;
};
export const railroad = (model: {
  title?: string;
  rules: { name: string; definition: Rule }[];
}): Diagram => {
  const turn = (rule: Rule): Tree => {
    const inner = rule.elements ?? rule.alternatives ?? (rule.element ? [rule.element] : []);
    const text = rule.value !== undefined ? `"${rule.value}"` : (rule.name ?? rule.type);
    return { text, children: inner.map(turn) };
  };
  return tree(
    model.title,
    model.rules.map((rule) => ({ text: rule.name, children: [turn(rule.definition)] })),
  );
};

type Git = {
  title?: string;
  branches: { name: string; order?: number }[];
  commits: {
    id: string;
    customId: boolean;
    type: string;
    branch: string;
    parents: string[];
    tags: string[];
  }[];
};
export const git = (model: Git): Diagram => {
  const branches = [...model.branches].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const lane = (name: string) => branches.findIndex((b) => b.name === name);
  const notes = model.commits.map((c) => [...c.tags, c.customId ? c.id : ''].join(' ').trim());
  return {
    title: model.title,
    nodes: [
      ...branches.map((b, i) => ({ id: `b${i}`, text: b.name, kind: 'note' as const })),
      // a dot, ringed for a merge, square when highlighted, hollow when picked from elsewhere
      ...model.commits.flatMap((c, i) =>
        c.type === 'REVERSE'
          ? []
          : {
              id: `c${i}`,
              text: '',
              kind: c.type === 'MERGE' ? ('end' as const) : ('start' as const),
              mark:
                c.type === 'HIGHLIGHT'
                  ? ('square' as const)
                  : c.type === 'CHERRY_PICK'
                    ? ('hollow' as const)
                    : undefined,
            },
      ),
      // a tag is framed, an id only written
      ...notes.flatMap((text, i) => {
        const kind = model.commits[i].tags.length ? ('note' as const) : ('bare' as const);
        return text ? [{ id: `t${i}`, text, kind }] : [];
      }),
    ],
    text: model.commits.map((c, i) => `${c.branch}: ${notes[i] || 'commit'}`),
    place: (sizes) => {
      const placed = empty();
      const left = Math.max(...branches.map((_, i) => sizes[`b${i}`].width)) + 24;
      // a column a commit, pushed along only where two names on one branch would run together
      const half = (i: number) => (notes[i] ? sizes[`t${i}`].width / 2 : 0);
      const at: { x: number; y: number }[] = [];
      // a lane is tall enough for a mark, its tag under it, and air
      const LANE = 84;
      model.commits.forEach((c, i) => {
        const clear = model.commits
          .slice(0, i)
          .map((other, j) => (other.branch === c.branch ? at[j].x + half(j) + half(i) + 10 : 0));
        // a line turns beside a tag rather than through it
        const merge = c.type === 'MERGE' && notes[i] ? at[i - 1].x + half(i) + 28 : 0;
        const forks = c.parents.map((id) => {
          const j = model.commits.findIndex((other) => other.id === id);
          return at[j] && model.commits[j].branch !== c.branch && c.type !== 'MERGE'
            ? at[j].x + Math.max(28, half(j) + 10) + 24
            : 0;
        });
        const next = i ? Math.max(at[i - 1].x + 56, merge, ...forks) : left + Math.max(20, half(0));
        at.push({ x: Math.max(next, ...clear), y: 30 + lane(c.branch) * LANE });
      });
      const put = (id: string, x: number, y: number, color: string) => {
        const size = sizes[id];
        placed.nodes[id] = { ...size, x: x - size.width / 2, y: y - size.height / 2, color };
      };
      branches.forEach((_, i) => put(`b${i}`, sizes[`b${i}`].width / 2, 30 + i * LANE, hue(i)));
      model.commits.forEach((c, i) => {
        const own = hue(lane(c.branch));
        // undone: a cross instead of the dot
        if (c.type === 'REVERSE')
          placed.heads.push({ x: at[i].x + 7, y: at[i].y, angle: 0, color: own, kind: 'cross' });
        else put(`c${i}`, at[i].x, at[i].y, own);
        if (notes[i]) {
          // under the mark, clear of its ring
          const y = at[i].y + 16 + sizes[`t${i}`].height / 2;
          put(`t${i}`, at[i].x, y, c.tags.length ? own : 'currentColor');
        }
        // a cherry-pick's second parent is where the change was copied from, not a line
        const parents = c.type === 'CHERRY_PICK' ? c.parents.slice(0, 1) : c.parents;
        for (const parent of parents) {
          const j = model.commits.findIndex((other) => other.id === parent);
          const from = at[j];
          if (!from) continue;
          if (from.y === at[i].y) {
            placed.lines.push({ ...across(from.x + 8, from.y, at[i].x - 8), color: own });
            continue;
          }
          // turning out to a new branch and back in to a merge. A merge keeps the colour of the
          // branch it brings in
          const out = from.y < at[i].y;
          const color = out ? own : hue(lane(model.commits[j].branch));
          const bend = out
            ? from.x + Math.max(28, half(j) + 10)
            : at[i].x - Math.max(28, half(i) + 10);
          const way = Math.sign(at[i].y - from.y);
          const tall = Math.abs(at[i].y - from.y);
          const turned = round(
            [
              across(from.x + 8, from.y, bend),
              { ...down(bend, from.y, from.y + tall), angle: (way * Math.PI) / 2 },
              across(bend, at[i].y, at[i].x - 8),
            ].map((line) => ({ ...line, color })),
          );
          placed.lines.push(...turned.lines);
          (placed.corners ??= []).push(...turned.corners);
        }
      });
      placed.width = Math.max(...model.commits.map((_, i) => at[i].x + Math.max(20, half(i)))) + 16;
      placed.height = 30 + (branches.length - 1) * LANE + 76;
      return placed;
    },
  };
};

type Gantt = {
  title?: string;
  tasks: {
    id: string;
    text: string;
    tags: string[];
    section: number;
    start: string;
    end: string;
  }[];
  sections: { text: string }[];
};
const DAY = 86_400_000;
const LENGTH: Record<string, number> = { d: 1, w: 7, M: 30, y: 365, h: 1 / 24 };
export const gantt = (model: Gantt): Diagram => {
  // dates written as YYYY-MM-DD, lengths as 3d or 1w, and "after id"
  const spans: { from: number; to: number }[] = [];
  model.tasks.forEach((task, i) => {
    const after = /^after\s+(.+)$/.exec(task.start)?.[1].split(/\s+/);
    const before = spans[i - 1]?.to ?? 0;
    const from = after
      ? Math.max(
          ...after.map((id) => spans[model.tasks.findIndex((t) => t.id === id)]?.to ?? before),
        )
      : Date.parse(task.start) / DAY || before;
    const long = /^([\d.]+)([dwMyh])$/.exec(task.end);
    const to = long
      ? from + Number(long[1]) * LENGTH[long[2]]
      : Date.parse(task.end) / DAY || from + 1;
    spans.push({ from, to });
  });
  const first = Math.min(...spans.map((s) => s.from));
  const days = Math.max(1, Math.max(...spans.map((s) => s.to)) - first);
  const date = (day: number) => new Date(day * DAY).toISOString().slice(5, 10);
  const heading = (i: number) =>
    task(i).section !== model.tasks[i - 1]?.section
      ? model.sections[task(i).section]?.text
      : undefined;
  const task = (i: number) => model.tasks[i];
  return {
    title: model.title,
    nodes: [
      { id: 'from', text: date(first), kind: 'bare' },
      { id: 'to', text: date(first + days), kind: 'bare' },
      ...model.tasks.flatMap((t, i) => [
        ...(heading(i) ? [{ id: `s${i}`, text: heading(i), kind: 'bare' as const }] : []),
        { id: `t${i}`, text: t.text.trim(), kind: 'bare' as const },
        ...(t.tags.includes('milestone')
          ? []
          : [{ id: `bar${i}`, text: ' ', kind: 'note' as const }]),
      ]),
    ],
    text: model.tasks.map(
      (t, i) => `${t.text.trim()}: ${date(spans[i].from)} – ${date(spans[i].to)}`,
    ),
    place: (sizes) => {
      const left =
        Math.max(
          ...Object.keys(sizes).flatMap((id) => (/^[ts]\d/.test(id) ? [sizes[id].width] : [])),
        ) + 16;
      const wide = 400;
      const placed = empty(left + wide + 40, 0);
      let y = 28;
      model.tasks.forEach((t, i) => {
        if (heading(i)) {
          placed.nodes[`s${i}`] = { ...sizes[`s${i}`], x: 0, y };
          y += 24;
        }
        const x = left + ((spans[i].from - first) / days) * wide;
        const width = Math.max(12, ((spans[i].to - spans[i].from) / days) * wide - 4);
        placed.nodes[`t${i}`] = { ...sizes[`t${i}`], x: 0, y: y + 6 };
        // the diamond's middle on the day
        if (t.tags.includes('milestone'))
          placed.heads.push({ x: x + 7.5, y: y + 16, angle: 0, kind: 'diamond-fill' });
        else placed.nodes[`bar${i}`] = { x, y, width, height: 32, stretch: true, fill: true };
        y += 44;
      });
      placed.nodes.from = { ...sizes.from, x: left, y: 0 };
      placed.nodes.to = { ...sizes.to, x: left + wide - sizes.to.width, y: 0 };
      placed.lines.push(across(left, 22, left + wide, 'dotted'));
      placed.height = y + 8;
      return placed;
    },
  };
};

type Cell = {
  id: string;
  type: string;
  label: string;
  span: number;
  children: Cell[];
  columns?: number;
};
export const block = (model: {
  title?: string;
  blocks: Cell[];
  columns: number;
  edges: {
    start: string;
    end: string;
    label?: string;
    arrowTypeStart?: string;
    arrowTypeEnd?: string;
    thickness?: string;
    pattern?: string;
  }[];
}): Diagram => {
  const shown = (cells: Cell[]): Cell[] =>
    cells.flatMap((c) => (c.children.length ? shown(c.children) : c.type === 'space' ? [] : [c]));
  return {
    title: model.title,
    nodes: shown(model.blocks).map((c) => ({ id: c.id, text: c.label, type: c.type })),
    text: model.edges.map((e) => `${e.start} → ${e.end}`),
    place: (sizes, _, emphasis) => {
      // from the words, not the measured boxes: those are stretched to the grid and would grow it
      const longest = Math.max(...shown(model.blocks).map((c) => c.label.length));
      // a diamond is measured by its words, so it can be asked
      const shaped = shown(model.blocks).filter(shapeOf);
      const step = Math.max(96, longest * 15 + 32, ...shaped.map((c) => sizes[c.id].width)) + 40;
      const placed = empty();
      // rows of the asked number of columns; a block of blocks is a frame round its own grid
      const grid = (cells: Cell[], columns: number, left: number, top: number) => {
        const count = columns > 0 ? columns : cells.length;
        let column = 0;
        let y = top;
        let tall = 48;
        let right = left;
        let row: string[] = [];
        // boxes stand level with the middle of a taller diamond beside them
        const level = () => {
          for (const id of row) placed.nodes[id].y = y + (tall - placed.nodes[id].height) / 2;
          row = [];
        };
        for (const cell of cells) {
          if (column + cell.span > count) {
            level();
            column = 0;
            y += tall + 40;
            tall = 48;
          }
          const x = left + column * step;
          let width = cell.span * step - 40;
          if (cell.children.length) {
            const inner = grid(cell.children, cell.columns ?? -1, x + 12, y + 24);
            const height = inner.bottom - y + 12;
            // a frame can end up wider than the columns it was given
            width = Math.max(width, inner.right - x + 12);
            placed.groups.push({
              x,
              y,
              width,
              height,
              title: '',
            });
            tall = Math.max(tall, height);
          } else if (cell.type !== 'space') {
            const { width: w, height: h } = sizes[cell.id];
            placed.nodes[cell.id] = shapeOf(cell)
              ? { x: x + (width - w) / 2, y, width: w, height: h }
              : { x, y, width, height: 48, stretch: true, fill: true };
            tall = Math.max(tall, placed.nodes[cell.id].height);
            row.push(cell.id);
          }
          right = Math.max(right, x + width);
          column += cell.span;
        }
        level();
        return { right, bottom: y + tall };
      };
      const size = grid(model.blocks, model.columns, 12, 12);
      for (const edge of model.edges) {
        const a = placed.nodes[edge.start];
        const b = placed.nodes[edge.end];
        if (!a || !b) continue;
        const from = { x: a.x + a.width / 2, y: a.y + a.height / 2 };
        const to = { x: b.x + b.width / 2, y: b.y + b.height / 2 };
        // out of the side that faces the other box
        const level = Math.abs(from.y - to.y) < 1;
        const way = Math.sign(level ? to.x - from.x : to.y - from.y);
        const side = (box: typeof a, middle: typeof from, by: number) =>
          level
            ? { x: middle.x + (by * box.width) / 2, y: middle.y }
            : { x: middle.x, y: middle.y + (by * box.height) / 2 };
        const stroke =
          edge.thickness === 'thick' ? 'thick' : edge.pattern === 'dotted' ? 'dotted' : 'normal';
        const drawing = connect(
          [side(a, from, way), side(b, to, -way)],
          stroke,
          {
            start: endsOf(edge.arrowTypeStart || 'arrow_open').end,
            end: endsOf(edge.arrowTypeEnd || 'arrow_open').end,
          },
          emphasis,
        );
        placed.lines.push(...drawing.lines);
        placed.heads.push(...drawing.heads);
      }
      placed.width = size.right + 12;
      placed.height = size.bottom + 12;
      return placed;
    },
  };
};

type C4 = {
  title?: string;
  elements: { alias: string; kind: string; label: string; descr: string; parent: number }[];
  boundaries: { label: string; parent: number }[];
  relations: { kind?: string; from: string; to: string; label: string }[];
};
export const c4 = (model: C4): Diagram => {
  const who = cast(model.elements.filter((e) => e.kind === 'person').map((e) => e.alias));
  return graph(
    model.title,
    model.elements.map((e) => ({
      id: e.alias,
      text: e.label,
      kind: e.kind === 'person' ? 'actor' : undefined,
      who: [who(e.alias)],
      rows: e.kind !== 'person' && e.descr ? [e.descr] : undefined,
    })),
    model.relations.map((r) => ({
      start: r.from,
      end: r.to,
      text: r.label,
      type: r.kind === 'birel' ? 'double_arrow_point' : 'arrow_point',
    })),
    model.boundaries
      .map((b, i) => ({
        id: `boundary${i}`,
        title: b.label,
        nodes: model.elements.filter((e) => e.parent === i).map((e) => e.alias),
      }))
      .filter((group) => group.nodes.length),
  );
};

type Requirements = {
  title?: string;
  direction?: string;
  requirements: { name: string; kind: string; requirementId: string; text: string }[];
  elements: { name: string; type: string }[];
  relations: { kind: string; src: string; dst: string }[];
};
export const requirement = (model: Requirements): Diagram =>
  graph(
    model.title,
    [
      ...model.requirements.map((r) => ({
        id: r.name,
        text: `«${r.kind}»\n${r.name}`,
        rows: [`id: ${r.requirementId}`, r.text],
      })),
      ...model.elements.map((e) => ({ id: e.name, text: e.name, rows: [e.type] })),
    ],
    model.relations.map((r) => ({
      start: r.src,
      end: r.dst,
      text: r.kind,
      // what holds the other has a plus at its end, and the rest are dashed arrows
      ...(r.kind === 'contains'
        ? { marks: { start: [{ kind: 'plus' as const }] } }
        : { stroke: 'dotted' }),
    })),
    [],
    model.direction,
  );

type Architecture = {
  title?: string;
  groups: { id: string; title: string; in?: string }[];
  services: { id: string; title?: string; icon?: string; in?: string }[];
  junctions: { id: string; in?: string }[];
  edges: { lhsId: string; rhsId: string; lhsInto: boolean; rhsInto: boolean; lhsDir: string }[];
};
export const architecture = (model: Architecture): Diagram =>
  graph(
    model.title,
    [
      // of its icons, only the ones for storage are drawn
      ...model.services.map((s) => ({ id: s.id, text: s.title ?? s.id, type: s.icon })),
      ...model.junctions.map((j) => ({ id: j.id, text: ' ' })),
    ],
    model.edges.map((e) => ({
      start: e.lhsId,
      end: e.rhsId,
      marks: {
        start: e.lhsInto ? [{ kind: 'arrow' }] : undefined,
        end: e.rhsInto ? [{ kind: 'arrow' }] : undefined,
      },
    })),
    model.groups.map((g) => ({
      id: g.id,
      title: g.title,
      nodes: [...model.services, ...model.junctions].filter((s) => s.in === g.id).map((s) => s.id),
    })),
    model.edges.every((e) => 'LR'.includes(e.lhsDir)) ? 'LR' : 'TB',
  );

type UseCase = {
  title?: string;
  direction?: string;
  actors: { id: string; label: string }[];
  useCases: { id: string; label: string }[];
  relationships: {
    source: string;
    target: string;
    label?: string;
    type?: string;
    arrowType?: string;
  }[];
};
export const useCase = (model: UseCase): Diagram => {
  const who = cast(model.actors.map((a) => a.id));
  return graph(
    model.title,
    [
      ...model.actors.map((a) => ({
        id: a.id,
        text: a.label,
        kind: 'actor' as const,
        who: [who(a.id)],
      })),
      ...model.useCases.map((u) => ({ id: u.id, text: u.label, type: 'ellipse' })),
    ],
    model.relationships.map((r) => ({
      start: r.source,
      end: r.target,
      marks: r.type === 'generalization' ? { end: [{ kind: 'triangle' }] } : undefined,
      type: r.arrowType === 'line' ? 'arrow_open' : `arrow_${r.arrowType ?? 'point'}`,
      text: r.label,
    })),
    [],
    model.direction,
  );
};

type Wardley = {
  title?: string;
  nodes: { id: string; label: string; x: number; y: number }[];
  links: { source: string; target: string; dashed: boolean }[];
  /** Where a part is heading, further along to the right. */
  trends?: { nodeId: string; targetX: number; targetY: number }[];
};
const STAGES = ['Genesis', 'Custom', 'Product', 'Commodity'];
export const wardley = (model: Wardley): Diagram => ({
  title: model.title,
  nodes: [
    ...STAGES.map((text, i) => ({ id: `stage${i}`, text, kind: 'bare' as const })),
    ...model.nodes.map((n) => ({ id: n.id, text: n.label })),
  ],
  text: model.links.map((l) => `${l.source} → ${l.target}`),
  place: (sizes) => {
    const placed = empty(560, 408);
    // x is how evolved it is, y how visible, both out of a hundred
    const at = new Map(model.nodes.map((n) => [n.id, { x: 40 + n.x * 4.8, y: 360 - n.y * 3.4 }]));
    for (const n of model.nodes) {
      const size = sizes[n.id];
      const point = at.get(n.id)!;
      placed.nodes[n.id] = { ...size, x: point.x - size.width / 2, y: point.y - size.height / 2 };
    }
    for (const link of model.links) {
      const a = at.get(link.source);
      const b = at.get(link.target);
      if (!a || !b) continue;
      placed.lines.push({
        ...a,
        length: Math.hypot(b.x - a.x, b.y - a.y),
        angle: Math.atan2(b.y - a.y, b.x - a.x),
        stroke: link.dashed ? 'dotted' : 'normal',
      });
    }
    for (const trend of model.trends ?? []) {
      const from = at.get(trend.nodeId);
      if (!from) continue;
      const to = { x: 40 + trend.targetX * 4.8, y: 360 - trend.targetY * 3.4 };
      const drawing = connect([from, to], 'dotted', endsOf('arrow_point'));
      placed.lines.push(...drawing.lines);
      placed.heads.push(...drawing.heads);
    }
    STAGES.forEach((_, i) => {
      placed.nodes[`stage${i}`] = { ...sizes[`stage${i}`], x: 20 + i * 135, y: 384 };
    });
    placed.lines.push(down(16, 8, 376), across(16, 376, 552));
    return placed;
  },
});

type Cynefin = { title?: string; domains: { name: string; items: { label: string }[] }[] };
const DOMAINS = ['complex', 'complicated', 'chaotic', 'clear', 'confusion'];
export const cynefin = (model: Cynefin): Diagram => {
  const items = (name: string) => model.domains.find((d) => d.name === name)?.items ?? [];
  return {
    title: model.title,
    nodes: DOMAINS.flatMap((name) =>
      items(name).map((item, i) => ({
        id: `${name}${i}`,
        text: item.label,
        kind: 'note' as const,
      })),
    ),
    text: DOMAINS.map(
      (name) =>
        `${name}: ${items(name)
          .map((i) => words(i.label))
          .join(', ')}`,
    ),
    place: (sizes) => {
      const tallest = Math.max(1, ...DOMAINS.map((name) => items(name).length));
      const height = 48 + tallest * 52;
      const placed = empty(624, height * 3 + 24);
      DOMAINS.forEach((name, i) => {
        const x = i === 4 ? 162 : (i % 2) * 312;
        const y = i === 4 ? height * 2 + 16 : Math.floor(i / 2) * (height + 8);
        placed.groups.push({ x, y, width: 300, height, title: name });
        items(name).forEach((_, j) => {
          placed.nodes[`${name}${j}`] = {
            ...sizes[`${name}${j}`],
            x: x + 16,
            y: y + 40 + j * 52,
            width: 268,
            stretch: true,
          };
        });
      });
      return placed;
    },
  };
};

type Events = {
  title?: string;
  frames: { id: string; kind: string; name: string }[];
};
const LANES: Record<string, number> = {
  ui: 0,
  pcr: 0,
  processor: 0,
  cmd: 1,
  command: 1,
  rmo: 1,
  readmodel: 1,
  evt: 2,
  event: 2,
};
export const eventModeling = (model: Events): Diagram => ({
  title: model.title,
  nodes: model.frames.map((f, i) => ({ id: `f${i}`, text: `${f.kind}\n${f.name}` })),
  text: model.frames.map((f) => `${f.id} ${f.kind} ${f.name}`),
  place: (sizes) => {
    const placed = empty();
    const step = Math.max(...Object.values(sizes).map((s) => s.width)) + 24;
    const middle: { x: number; y: number }[] = [];
    model.frames.forEach((f, i) => {
      const size = sizes[`f${i}`];
      const x = 12 + i * step;
      const y = 12 + (LANES[f.kind] ?? 1) * 100;
      placed.nodes[`f${i}`] = { ...size, x, y };
      middle.push({ x: x + size.width / 2, y: y + size.height / 2 });
      if (i) {
        const a = middle[i - 1];
        const left = x;
        placed.lines.push(across(a.x + sizes[`f${i - 1}`].width / 2, a.y, middle[i].x));
        if (a.y !== middle[i].y) {
          const lower = middle[i].y > a.y;
          const end = lower ? y : y + size.height;
          placed.lines.push(lower ? down(middle[i].x, a.y, end) : down(middle[i].x, end, a.y));
          placed.heads.push({ x: middle[i].x, y: end, angle: lower ? Math.PI / 2 : -Math.PI / 2 });
        } else placed.heads.push({ x: left, y: a.y, angle: 0 });
      }
    });
    placed.width = 12 + model.frames.length * step;
    placed.height = 312;
    return placed;
  },
});
