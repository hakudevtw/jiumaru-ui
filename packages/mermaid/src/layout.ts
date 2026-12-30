import dagre from '@dagrejs/dagre';

// a line runs past a corner by half its own width, which closes the corner without crossing it, and
// past its two ends by enough to reach into the boxes
const CLOSE = 0.75;
export const PAST = 3;
/** The `joint` of piece `at` of a line in `count` pieces. */
export const joints = (at: number, count: number): [number, number] => [
  at ? CLOSE : PAST,
  at < count - 1 ? CLOSE : PAST,
];

// half the gap between a double line's two, and how far they stop before the tip
const APART = 1.75;
const SHORT = 6;

// a stroke across a line, before the little it runs past each end
const BAR = 6;

/** What this package reads of Mermaid's flowchart model. */
export type FlowModel = {
  direction?: string;
  title?: string;
  vertices: {
    id: string;
    text?: string;
    labelType?: string;
    type?: string;
    /** Lines under the name, for a table or a class. */
    rows?: string[];
    /** How it is drawn. A box without one. */
    kind?: 'start' | 'end' | 'actor' | 'bare' | 'note' | 'bar';
    /** Words without a box that stand over others: a little larger. */
    heading?: boolean;
    /** Which of her characters stand for an actor, by `cast`. Jiumaru without it. */
    who?: number[];
    /** A dot's shape, for one that is not the plain kind: square, or hollow. */
    mark?: 'square' | 'hollow';
    color?: string;
    /** What a box is filled with, and the colour of its words, when the diagram says. */
    fill?: string;
    ink?: string;
  }[];
  edges: {
    start: string;
    end: string;
    type?: string;
    stroke?: string;
    text?: string;
    labelType?: string;
    /** What is drawn at its two ends, when the type has no name for it. */
    marks?: Ends;
    color?: string;
    /** Written beside its two ends, such as how many of each there are. */
    counts?: [start?: string, end?: string];
    /** Says in words what the marks show. */
    alt?: string;
  }[];
  subgraphs: { id: string; title?: string; nodes: string[]; color?: string; fill?: string }[];
  /** Lines turn with a rounded corner rather than crossing. */
  round?: boolean;
  /** Room between one rank and the next, for a diagram whose line ends carry much. */
  ranksep?: number;
  /** The subgraphs are swimlanes: side by side and equally long, one step in line with the next. */
  lanes?: boolean;
};

/**
 * A character for each person: the first is jiumaru, who has the leading part, and the others take
 * turns after that.
 */
export const cast = (people: string[]) => {
  const names = [...new Set(people)];
  return (name: string) => {
    const at = names.indexOf(name);
    return at < 1 ? 0 : 1 + ((at - 1) % 3);
  };
};

// one ink first, and the theme's colours only to tell groups apart
const HUES = [
  'currentColor',
  ...['info', 'warning', 'success', 'bad'].map((n) => `var(--sk-${n})`),
];
/** The colour of the group at this place, the theme's chart colour if it has one. */
export const hue = (at: number) => `var(--sk-chart-${(at % 5) + 1}, ${HUES[at % 5]})`;

export type Size = { width: number; height: number };
export type Point = { x: number; y: number };
/** `stretch` gives the box its width rather than leaving it as wide as its words. */
export type Box = Point &
  Size & { stretch?: boolean; fill?: boolean; color?: string; diamond?: boolean; oval?: boolean };

/** The shapes that are not a box, by the names Mermaid has for them. */
const SHAPES = {
  diamond: /^(diamond|diam|decision|question)$/,
  oval: /^(ellipse|circle|doublecircle|circ|dbl-circ)$/,
  can: /^(cylinder|cyl|database|db|disk)$/,
};
export type Shape = keyof typeof SHAPES;
export const shapeOf = (node: { type?: string; kind?: string }) =>
  node.kind
    ? undefined
    : (Object.keys(SHAPES) as Shape[]).find((shape) => SHAPES[shape].test(node.type ?? ''));
// boxes with another frame: nothing else about them differs
const FRAMES = {
  round: /^(round|rounded|event)$/,
  pill: /^(stadium|pill|terminal)$/,
  lean: /^(lean_right|lean-right|lean-r|in-out)$/,
  'lean-back': /^(lean_left|lean-left|lean-l|out-in)$/,
  hexagon: /^(hexagon|hex|prepare)$/,
  document: /^(doc|document)$/,
};
type Frame = keyof typeof FRAMES;
export const frameOf = (node: { type?: string; kind?: string }) =>
  node.kind
    ? undefined
    : (Object.keys(FRAMES) as Frame[]).find((frame) => FRAMES[frame].test(node.type ?? ''));
// in her drawings: how far the slanted sides and the points reach in, and how far above its box the
// bottom of the document runs, from left to right
const LEAN = 14;
const TIP = 19;
const WAVE = { height: 60, depths: [2, 2, 3.5, 7, 10.5, 14, 16, 16, 15, 13, 10, 6] };

/** How far inside its box the outline of a frame is, where a line meets the box. */
export const insetOf = (frame: Frame | undefined, box: Box, at: Point, upright: boolean) => {
  const x = at.x - box.x;
  const y = (at.y - box.y) / box.height;
  if (frame === 'document' && upright && y > 0.5) {
    const along = Math.max(0, Math.min(1, x / box.width)) * (WAVE.depths.length - 1);
    const i = Math.min(Math.floor(along), WAVE.depths.length - 2);
    const depth = WAVE.depths[i] + (WAVE.depths[i + 1] - WAVE.depths[i]) * (along - i);
    return (depth * box.height) / WAVE.height;
  }
  if (frame === 'hexagon')
    return upright
      ? Math.max(0, 1 - Math.min(x, box.width - x) / TIP) * (box.height / 2)
      : Math.abs(y - 0.5) * 2 * TIP;
  if ((frame === 'lean' || frame === 'lean-back') && !upright) {
    const down = frame === 'lean' ? y : 1 - y;
    return LEAN * (x < box.width / 2 ? 1 - down : down);
  }
  return 0;
};
export const isDiamond = (node: { type?: string; kind?: string }) => shapeOf(node) === 'diamond';

// her drawing's size, the slope of its edges, and the room its line takes inside that size
const DIAMOND = { width: 137, height: 86, slope: 0.617, edge: 8 };

/** The smallest diamond, never under the drawing's own size, that words this big fit inside. */
export const diamondAround = (text: Size): Size => {
  // a choice in a state diagram has no words, and a large empty diamond looks like some are missing
  if (text.width < 8) return { width: 64, height: 64 * DIAMOND.slope };
  const across = text.width + 8 + (text.height + 4) / DIAMOND.slope + DIAMOND.edge;
  const width = Math.max(DIAMOND.width, Math.ceil(across));
  return { width, height: DIAMOND.height + (width - DIAMOND.width) * DIAMOND.slope };
};

// her cylinder's size, and the width of the room for words inside it
const CAN = { width: 98, height: 101, room: 82 };

/** The size of a shape that words this big fit inside. */
export const shapeSize = (shape: Shape, text: Size, type?: string): Size => {
  if (shape === 'diamond') return diamondAround(text);
  if (shape === 'can') {
    const scale = Math.max(1, text.width / CAN.room);
    return { width: CAN.width * scale, height: CAN.height * scale };
  }
  const width = Math.ceil(text.width * 1.42) + 16;
  const height = Math.ceil(text.height * 1.42) + 16;
  if (type === 'ellipse') return { width: Math.max(120, width), height: Math.max(56, height) };
  const across = Math.max(72, width, height);
  return { width: across, height: across };
};

/** How much the drawing itself is enlarged: not at all until its edges are too short to meet. */
export const diamondScale = (width: number) => Math.max(1, width / (DIAMOND.width * 1.8));

export type Line = Point & {
  length: number;
  angle: number;
  stroke: string;
  color?: string;
  /** How far it runs on past its start and its end, for a line that meets another at a corner. */
  joint?: [number, number];
};
/** What a line can end in. `many` is the arrowhead turned round: the crow's foot. */
export type HeadKind =
  | 'arrow'
  | 'many'
  | 'diamond'
  | 'diamond-fill'
  | 'triangle'
  | 'triangle-fill'
  | 'cross'
  | 'circle'
  | 'plus';
/** A `bar` is a short stroke across the line. `back` is how far from the end it stands. */
export type Mark = { kind: HeadKind | 'bar'; back?: number };
export type Ends = { start?: Mark[]; end?: Mark[] };
export type Head = Point & { angle: number; color?: string; kind?: HeadKind };
/** How a `==>` line stands out: drawn twice, or in a colour. */
export type Emphasis = 'double' | 'color';
export type Placed = {
  width: number;
  height: number;
  nodes: Record<string, Box>;
  groups: (Box & { title: string; color?: string; paper?: string; circle?: boolean })[];
  /** Plain colour behind everything: a stretch of a sequence, or the time someone is busy. */
  fills?: (Box & { color: string; over?: boolean })[];
  lines: Line[];
  heads: Head[];
  /** `clear` has no line behind it to hide. */
  labels: (Point & { text: string; clear?: boolean })[];
  corners?: Corner[];
};
/** A turn in a line, drawn with the corner of her button. `angle` is in degrees. */
export type Corner = Point & { angle: number; color?: string };

// how far the drawn corner reaches along each line, and how far a line runs past its own end
const TURNED = 12.7;
const OVER = -1;

/** Pieces of one line that follow on at right angles, with the corners rounded where there is room. */
export const round = (pieces: Line[]) => {
  const lines = pieces.map((piece, i) => ({ ...piece, joint: joints(i, pieces.length) }));
  const corners: Corner[] = [];
  const step = TURNED + OVER;
  for (let i = 1; i < lines.length; i++) {
    const a = lines[i - 1];
    const b = lines[i];
    if (a.length < step || b.length < step) continue;
    // the two arms, seen from the corner
    const x = Math.sign(Math.round(Math.cos(b.angle) - Math.cos(a.angle)));
    const y = Math.sign(Math.round(Math.sin(b.angle) - Math.sin(a.angle)));
    if (!x || !y) continue;
    corners.push({
      x: b.x,
      y: b.y,
      angle: y > 0 ? (x > 0 ? 0 : 90) : x < 0 ? 180 : 270,
      color: a.color,
    });
    a.joint[1] = PAST;
    b.joint[0] = PAST;
    a.length -= step;
    b.x += Math.cos(b.angle) * step;
    b.y += Math.sin(b.angle) * step;
    b.length -= step;
  }
  return { lines, corners };
};

const ENTITIES: Record<string, string> = {
  quot: '"',
  amp: '&',
  lt: '<',
  gt: '>',
  apos: "'",
  nbsp: ' ',
};

/** A label as plain text: what would be formatting or an icon in Mermaid is left out. */
export const words = (text = '', type?: string) => {
  const plain = text
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/?(b|i|u|em|strong|small|sub|sup|code)>/gi, '')
    .replace(/\bfa[a-z]?:fa-[\w-]+/g, '')
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&(\w+);/g, (all, name) => ENTITIES[name] ?? all);
  return (type === 'markdown' ? plain.replace(/\*\*|__|[*`]/g, '') : plain).trim();
};

const center = (box: Box) => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 });

/** Right angles from one box to another, for a chart that reads downwards. */
const route = (a: Box, b: Box, aside = 0): Point[] => {
  const from = center(a);
  const to = center(b);
  // back up the chart: round the outside, clear of the lines going down
  if (to.y < from.y) {
    const right = from.x >= to.x;
    const edge = (box: Box) => (right ? box.x + box.width : box.x);
    const lane = (right ? Math.max : Math.min)(edge(a), edge(b)) + (right ? 32 : -32);
    return [
      { x: edge(a), y: from.y },
      { x: lane, y: from.y },
      { x: lane, y: to.y },
      { x: edge(b), y: to.y },
    ];
  }
  // a diamond is left and entered by its tips, with a bend early on when they are not in line
  const near = Math.abs(to.x - from.x) < a.width / 2 + 24;
  const tips = a.diamond || b.diamond;
  if (tips && b.y - a.y - a.height > 24 && near) {
    const inside = (x: number, box: Box) => x > box.x + 12 && x < box.x + box.width - 12;
    const out = a.diamond || !inside(to.x, a) ? from.x : to.x;
    const into = b.diamond || !inside(out, b) ? to.x : out;
    const start = { x: out, y: a.y + a.height };
    const end = { x: into, y: b.y };
    if (Math.abs(into - out) < 1) return [start, end];
    return [start, { x: out, y: start.y + 16 }, { x: into, y: start.y + 16 }, end];
  }
  // one above the other: straight down, unless that would only graze the side tip of a diamond
  const left = Math.max(a.x, b.x);
  const right = Math.min(a.x + a.width, b.x + b.width);
  // a dot is narrower than the overlap asked of two boxes: its own width is enough
  if ((near || !tips) && right - left > 0 && right - left >= Math.min(24, a.width, b.width)) {
    const inside = (x: number) => x > left + 12 && x < right - 12;
    const x = inside(to.x) ? to.x : inside(from.x) ? from.x : (left + right) / 2;
    return [
      { x, y: a.y + a.height },
      { x, y: b.y },
    ];
  }
  // off to a side: out of the side, then down into the top
  const side = to.x > from.x ? a.x + a.width : a.x;
  return [
    { x: side, y: from.y },
    { x: to.x + aside, y: from.y },
    { x: to.x + aside, y: b.y },
  ];
};

/** Moves the end of a line that misses a diamond's tip in to the slanted edge. */
const ontoEdge = (end: Point, next: Point, box: Box): Point => {
  if (!box.diamond && !box.oval) return end;
  const middle = center(box);
  // how far in from the box the outline is, this far off the middle
  const curve = (off: number, across: number, along: number) =>
    (along / 2) * (1 - Math.sqrt(Math.max(0, 1 - ((2 * off) / across) ** 2)));
  if (box.oval) {
    if (Math.abs(next.x - end.x) < 0.01) {
      const depth = curve(Math.abs(end.x - middle.x), box.width, box.height);
      return { x: end.x, y: end.y + Math.sign(middle.y - end.y) * depth };
    }
    const depth = curve(Math.abs(end.y - middle.y), box.height, box.width);
    return { x: end.x + Math.sign(middle.x - end.x) * depth, y: end.y };
  }
  if (Math.abs(next.x - end.x) < 0.01) {
    const depth = (Math.abs(end.x - middle.x) / box.width) * box.height;
    return { x: end.x, y: end.y + Math.sign(middle.y - end.y) * depth };
  }
  const depth = (Math.abs(end.y - middle.y) / box.height) * box.width;
  return { x: end.x + Math.sign(middle.x - end.x) * depth, y: end.y };
};

/** A small loop out of the side, for a line from a box to itself. */
const loop = (box: Box): Point[] => {
  const right = box.x + box.width;
  const top = box.y + box.height * 0.25;
  const bottom = box.y + box.height * 0.75;
  return [
    { x: right, y: top },
    { x: right + 28, y: top },
    { x: right + 28, y: bottom },
    { x: right, y: bottom },
  ];
};

/** The same route moved to one side, its corners moved so that the two still run level. */
const beside = (points: Point[], by: number): Point[] => {
  const sides = points.slice(1).map((to, i) => {
    const from = points[i];
    const length = Math.hypot(to.x - from.x, to.y - from.y) || 1;
    return { x: (-(to.y - from.y) / length) * by, y: ((to.x - from.x) / length) * by };
  });
  return points.map(({ x, y }, i) => {
    const before = sides[i - 1];
    const after = sides[i];
    // every corner is a right angle, so the two sides simply add up
    return { x: x + (before?.x ?? 0) + (after?.x ?? 0), y: y + (before?.y ?? 0) + (after?.y ?? 0) };
  });
};

/** The end of a route, short of the arrowhead, so that a double line stops at its two strokes. */
const shorten = (end: Point, next: Point, by: number): Point => {
  const length = Math.hypot(next.x - end.x, next.y - end.y) || 1;
  return {
    x: end.x + ((next.x - end.x) / length) * by,
    y: end.y + ((next.y - end.y) / length) * by,
  };
};

const KINDS: Record<string, HeadKind> = { arrow_cross: 'cross', arrow_circle: 'circle' };

/** The marks for the names Mermaid gives its arrows, e.g. `double_arrow_point`. */
export const endsOf = (type = ''): Ends => {
  if (type === 'arrow_open') return {};
  if (type === 'arrow_back') return { start: [{ kind: 'arrow' }] };
  const mark = [{ kind: KINDS[type.replace('double_', '')] ?? 'arrow' }];
  return { start: type.startsWith('double_') ? mark : undefined, end: mark };
};

/** The straight pieces along some points, and what is drawn at the two ends. */
export const connect = (
  points: Point[],
  stroke: string,
  marks: Ends,
  emphasis: Emphasis = 'double',
  own?: string,
) => {
  const color = stroke === 'thick' && emphasis === 'color' ? 'var(--sk-flow-emphasis)' : own;
  const straight = (route: Point[]): Line[] =>
    route.slice(1).map((to, i) => {
      const from = route[i];
      return {
        ...(route.length > 2 && { joint: joints(i, route.length - 1) }),
        x: from.x,
        y: from.y,
        length: Math.hypot(to.x - from.x, to.y - from.y),
        angle: Math.atan2(to.y - from.y, to.x - from.x),
        stroke,
        color,
      };
    });
  const pieces = straight(points);
  let lines = pieces;
  if (stroke === 'thick' && emphasis === 'double') {
    const short = [...points];
    if (marks.start) short[0] = shorten(points[0], points[1], SHORT);
    if (marks.end) short[short.length - 1] = shorten(points.at(-1)!, points.at(-2)!, SHORT);
    lines = [APART, -APART].flatMap((by) =>
      straight(beside(short, by)).map((piece) => ({ joint: joints(0, 1), ...piece })),
    );
  }
  const heads: Head[] = [];
  const draw = (end: Point, angle: number, list: Mark[] = []) => {
    for (const { kind, back = 0 } of list) {
      const at = { x: end.x - Math.cos(angle) * back, y: end.y - Math.sin(angle) * back };
      if (kind !== 'bar') heads.push({ ...at, angle, color, kind });
      else
        lines = [
          ...lines,
          {
            x: at.x + Math.sin(angle) * (BAR / 2),
            y: at.y - Math.cos(angle) * (BAR / 2),
            length: BAR,
            angle: angle + Math.PI / 2,
            stroke: 'normal',
          },
        ];
    }
  };
  draw(points.at(-1)!, pieces.at(-1)!.angle, marks.end);
  draw(points[0], pieces[0].angle + Math.PI, marks.start);
  return { pieces, lines, heads };
};

const within = (box: Box, frame: Box) =>
  box.x >= frame.x &&
  box.y >= frame.y &&
  box.x + box.width <= frame.x + frame.width &&
  box.y + box.height <= frame.y + frame.height;

/** Whether any straight piece of the line runs through one of the boxes. */
const crosses = (points: Point[], boxes: Box[]) =>
  points.slice(1).some((to, i) => {
    const from = points[i];
    return boxes.some(
      (box) =>
        Math.max(from.x, to.x) > box.x + 2 &&
        Math.min(from.x, to.x) < box.x + box.width - 2 &&
        Math.max(from.y, to.y) > box.y + 2 &&
        Math.min(from.y, to.y) < box.y + box.height - 2,
    );
  });

/** Round the outside of everything between the two boxes, leaving and arriving through the gaps. */
const around = (a: Box, b: Box, boxes: Box[], taken: { left: number; right: number }): Point[] => {
  const from = center(a);
  const to = center(b);
  const top = Math.min(a.y, b.y);
  const bottom = Math.max(a.y + a.height, b.y + b.height);
  const between = boxes.filter((box) => box.y < bottom && box.y + box.height > top);
  const left = Math.min(...between.map((box) => box.x));
  const right = Math.max(...between.map((box) => box.x + box.width));
  const side = right - from.x + (right - to.x) <= from.x - left + (to.x - left) ? 'right' : 'left';
  const lane = side === 'right' ? right + 24 + taken.right * 12 : left - 24 - taken.left * 12;
  taken[side]++;
  const down = to.y >= from.y;
  const out = down ? a.y + a.height : a.y;
  const into = down ? b.y : b.y + b.height;
  const step = down ? 18 : -18;
  return [
    { x: from.x, y: out },
    { x: from.x, y: out + step },
    { x: lane, y: out + step },
    { x: lane, y: into - step },
    { x: to.x, y: into - step },
    { x: to.x, y: into },
  ];
};

const PAD = 28;
const TITLE = 32;
// room round the drawing for the lines that go back up
const MARGIN = 40;

/** Where dagre puts the boxes, and a frame round what is in each subgraph. */
const arrange = (model: FlowModel, sizes: Record<string, Size>) => {
  const sideways = model.direction === 'LR' || model.direction === 'RL';
  const reversed = model.direction === 'BT' || model.direction === 'RL';
  const graph = new dagre.graphlib.Graph({ compound: true, multigraph: true });
  graph.setGraph({
    rankdir: sideways ? (reversed ? 'RL' : 'LR') : reversed ? 'BT' : 'TB',
    nodesep: 40,
    // a frame reaches into the gap on both sides of it
    ranksep: model.ranksep ?? (model.subgraphs.length ? 80 : 56),
    marginx: MARGIN,
    marginy: MARGIN,
  });
  graph.setDefaultEdgeLabel(() => ({}));
  const groupIds = new Set(model.subgraphs.map((group) => group.id));
  for (const { id } of model.vertices) if (!groupIds.has(id)) graph.setNode(id, { ...sizes[id] });
  for (const group of model.subgraphs) graph.setNode(group.id, {});
  for (const group of model.subgraphs)
    for (const id of group.nodes) if (graph.hasNode(id)) graph.setParent(id, group.id);
  // dagre cannot join a subgraph: a line into one is laid out as if it went to the first box in it,
  // and a line out of one as if it left the last. It is drawn to the subgraph's frame
  const members = (id: string): string[] =>
    model.subgraphs.find((group) => group.id === id)?.nodes.flatMap(members) ?? [id];
  const stand = (id: string, side: 'start' | 'end') => {
    if (!groupIds.has(id)) return id;
    const inside = members(id);
    const other = side === 'start' ? 'end' : 'start';
    const joined = (box: string) =>
      model.edges.some((edge) => edge[side] === box && inside.includes(edge[other]));
    return inside.find((box) => !joined(box)) ?? inside[0];
  };
  model.edges.forEach((edge, i) => {
    const size = edge.text ? { width: words(edge.text).length * 14, height: 20 } : {};
    // dagre takes a line from a box to itself as a rank of its own; it is drawn here instead
    if (edge.start === edge.end) return;
    const start = stand(edge.start, 'start');
    const end = stand(edge.end, 'end');
    // between a subgraph and what is in it
    if (!start || !end || start === end) return;
    graph.setEdge(start, end, size, String(i));
  });
  dagre.layout(graph);

  const boxes: Record<string, Box> = {};
  for (const id of graph.nodes()) {
    if (groupIds.has(id)) continue;
    const { x, y } = graph.node(id);
    const { width, height } = sizes[id];
    boxes[id] = { x: x - width / 2, y: y - height / 2, width, height };
  }
  // inner subgraphs come first in Mermaid's list, so their frames exist when the outer one needs them
  const groups: Placed['groups'] = [];
  const nodes = { ...boxes };
  for (const group of model.subgraphs) {
    const inside = group.nodes.flatMap((id) => (boxes[id] ? [boxes[id]] : []));
    if (!inside.length) continue;
    const x = Math.min(...inside.map((box) => box.x)) - PAD;
    const y = Math.min(...inside.map((box) => box.y)) - PAD - TITLE;
    const frame = {
      x,
      y,
      width: Math.max(...inside.map((box) => box.x + box.width)) + PAD - x,
      height: Math.max(...inside.map((box) => box.y + box.height)) + PAD - y,
    };
    boxes[group.id] = frame;
    groups.push({ ...frame, title: words(group.title), color: group.color, paper: group.fill });
  }
  const { width = 0, height = 0 } = graph.graph();
  return { nodes, boxes, groups, width, height };
};

/** Each node one step after the furthest node that leads to it; a line back does not count. */
const steps = (model: FlowModel, ids: string[]) => {
  const step: Record<string, number> = {};
  const order: string[] = [];
  const seen = new Set<string>();
  const forward: [string, string][] = [];
  const walk = (id: string, path: Set<string>) => {
    seen.add(id);
    path.add(id);
    for (const { start, end } of model.edges) {
      if (start !== id || !ids.includes(end) || path.has(end)) continue;
      forward.push([start, end]);
      if (!seen.has(end)) walk(end, path);
    }
    path.delete(id);
    order.unshift(id);
  };
  for (const id of ids) if (!seen.has(id)) walk(id, new Set());
  for (const id of order) {
    step[id] ??= 0;
    for (const [start, end] of forward)
      if (start === id) step[end] = Math.max(step[end] ?? 0, step[id] + 1);
  }
  return step;
};

/** Swimlanes: rows for a chart that reads across, columns for one that reads downwards. */
const inLanes = (model: FlowModel, sizes: Record<string, Size>) => {
  const sideways = model.direction === 'LR' || model.direction === 'RL';
  const reversed = model.direction === 'BT' || model.direction === 'RL';
  const groupIds = new Set(model.subgraphs.map((group) => group.id));
  const ids = model.vertices.map((vertex) => vertex.id).filter((id) => !groupIds.has(id));
  // a subgraph inside another is part of that lane, not a lane of its own
  const members = (id: string): string[] => {
    const group = model.subgraphs.find((other) => other.id === id);
    return group ? group.nodes.flatMap(members) : [id];
  };
  const lanes = model.subgraphs
    .filter((group) => !model.subgraphs.some((other) => other.nodes.includes(group.id)))
    .map((group) => ({
      id: group.id,
      title: words(group.title),
      nodes: members(group.id).filter((id) => ids.includes(id)),
    }));
  const loose = ids.filter((id) => !lanes.some((lane) => lane.nodes.includes(id)));
  if (loose.length) lanes.push({ id: '', title: '', nodes: loose });

  const step = steps(model, ids);
  const count = Math.max(0, ...ids.map((id) => step[id])) + 1;
  const along = (id: string) => (sideways ? sizes[id].width : sizes[id].height);
  const beside = (id: string) => (sideways ? sizes[id].height : sizes[id].width);
  const length = Array.from({ length: count }, (_, i) =>
    Math.max(0, ...ids.filter((id) => step[id] === i).map(along)),
  );
  // room between two steps for the arrow, and for the words on it
  const gap = Math.max(
    64,
    ...model.edges.map((edge) => (sideways && edge.text ? words(edge.text).length * 14 + 40 : 0)),
  );
  const head = sideways ? 0 : TITLE;
  const starts: number[] = [];
  let end = MARGIN + head + PAD;
  for (const size of length) {
    starts.push(end);
    end += size + gap;
  }
  const full = end - gap + PAD - MARGIN;

  const boxes: Record<string, Box> = {};
  const groups: Placed['groups'] = [];
  let across = MARGIN;
  for (const lane of lanes) {
    const rows = starts.map((_, i) => lane.nodes.filter((id) => step[id] === i));
    const needs = rows.map((row) => row.reduce((sum, id) => sum + beside(id) + 24, -24));
    const title = sideways ? TITLE : 0;
    // wide enough for its name, too
    const least = sideways ? 0 : lane.title.length * 16 + 32;
    const thick = Math.max(least, Math.max(0, ...needs) + PAD * 2 + title);
    rows.forEach((row, i) => {
      let at = across + title + (thick - title - needs[i]) / 2;
      for (const id of row) {
        const { width, height } = sizes[id];
        let from = starts[i] + (length[i] - along(id)) / 2;
        if (reversed) from = MARGIN * 2 + full - from - along(id);
        boxes[id] = sideways
          ? { x: from, y: at, width, height }
          : { x: at, y: from, width, height };
        at += beside(id) + 24;
      }
    });
    const frame = sideways
      ? { x: MARGIN, y: across, width: full, height: thick }
      : { x: across, y: MARGIN, width: thick, height: full };
    if (lane.id) boxes[lane.id] = frame;
    groups.push({ ...frame, title: lane.title });
    across += thick;
  }
  const nodes = Object.fromEntries(Object.entries(boxes).filter(([id]) => !groupIds.has(id)));
  const long = full + MARGIN * 2;
  const wide = across + MARGIN;
  return {
    nodes,
    boxes,
    groups,
    width: sideways ? long : wide,
    height: sideways ? wide : long,
  };
};

/** The bar where a state splits in several, or they come together again: long enough to reach them. */
const barSize = (model: FlowModel, id: string, sideways: boolean): Size => {
  const count = (side: 'start' | 'end') => model.edges.filter((edge) => edge[side] === id).length;
  const long = Math.max(96, Math.max(count('start'), count('end')) * (sideways ? 80 : 130));
  return sideways ? { width: 12, height: long } : { width: long, height: 12 };
};

export function place(
  model: FlowModel,
  measured: Record<string, Size>,
  emphasis: Emphasis = 'double',
): Placed {
  const sideways = model.direction === 'LR' || model.direction === 'RL';
  const reversed = model.direction === 'BT' || model.direction === 'RL';
  const groupIds = new Set(model.subgraphs.map((group) => group.id));
  const bars = model.vertices.filter((vertex) => vertex.kind === 'bar');
  const sizes = {
    ...measured,
    ...Object.fromEntries(bars.map(({ id }) => [id, barSize(model, id, sideways)])),
  };
  const { nodes, boxes, groups, width, height } = (model.lanes ? inLanes : arrange)(model, sizes);

  // route as if the chart read downwards, then turn the result back
  const turnBox = ({ x, y, width, height }: Box): Box => {
    const box = sideways ? { x: y, y: x, width: height, height: width } : { x, y, width, height };
    return reversed ? { ...box, y: -box.y - box.height } : box;
  };
  const turnBack = ({ x, y }: Point): Point => {
    const down = reversed ? -y : y;
    return sideways ? { x: down, y: x } : { x, y: down };
  };

  const shapes = new Map(model.vertices.map((vertex) => [vertex.id, shapeOf(vertex)]));
  const frames = new Map(model.vertices.map((vertex) => [vertex.id, frameOf(vertex)]));
  /** Where a line meets the outline of a box: a shape's, or that of a frame with slanted sides. */
  const meet = (id: string, end: Point, next: Point): Point => {
    const frame = frames.get(id);
    if (!frame) return ontoEdge(end, next, turned(id));
    const down = Math.abs(next.x - end.x) < 0.01;
    const depth = insetOf(frame, boxes[id], turnBack(end), down !== sideways);
    const middle = center(turned(id));
    return down
      ? { x: end.x, y: end.y + Math.sign(middle.y - end.y) * depth }
      : { x: end.x + Math.sign(middle.x - end.x) * depth, y: end.y };
  };
  const turned = (id: string): Box => ({
    ...turnBox(boxes[id]),
    diamond: shapes.get(id) === 'diamond',
    oval: shapes.get(id) === 'oval',
  });

  const lines: Line[] = [];
  const corners: Corner[] = [];
  const heads: Head[] = [];
  const labels: Placed['labels'] = [];
  const taken = { left: 0, right: 0 };
  const drawn = model.edges.filter(
    (edge) => boxes[edge.start] && boxes[edge.end] && edge.stroke !== 'invisible',
  );
  const pair = (edge: FlowModel['edges'][number]) => `${edge.start}\n${edge.end}`;
  // lines that come in from the side share their last stretch. When they do not look alike, or each
  // has words, one would be written over the other, so they come in beside each other
  const aside = (edge: FlowModel['edges'][number]) => {
    const b = turned(edge.end);
    if (b.diamond) return 0;
    const all = drawn
      .filter((other) => other.end === edge.end && other.start !== other.end)
      .filter((other) => route(turned(other.start), b).length === 3);
    const alike =
      all.filter((other) => other.text).length < 2 &&
      new Set(all.map((other) => `${other.stroke} ${other.color}`)).size < 2;
    if (alike) return 0;
    const at = (other: typeof edge) => center(turned(other.start)).x;
    const order = [...new Set(all.map(at))].sort((one, two) => one - two).indexOf(at(edge));
    const gap = Math.min(32, (b.width - 24) / all.length);
    return (order - (all.length - 1) / 2) * gap;
  };
  for (const [index, edge] of drawn.entries()) {
    const a = turned(edge.start);
    const b = turned(edge.end);
    // several lines between the same two boxes sit side by side
    const twins = drawn.filter((other) => pair(other) === pair(edge));
    const twin = twins.indexOf(drawn[index]);
    const others = Object.entries(boxes)
      .filter(([id]) => !groupIds.has(id) && id !== edge.start && id !== edge.end)
      .map(([, box]) => turnBox(box))
      // what sits inside a frame the line starts or ends at is not in its way
      .filter((box) => !within(box, a) && !within(box, b));
    let path = edge.start === edge.end ? loop(a) : route(a, b, aside(edge));
    if (edge.start !== edge.end && crosses(path, others))
      path = around(a, b, [a, b, ...others], taken);
    else if (path.length === 2 && twins.length > 1) {
      const shift = (twin - (twins.length - 1) / 2) * 24;
      path = path.map((p) => ({ x: p.x + shift, y: p.y }));
    }
    path = [
      meet(edge.start, path[0], path[1]),
      ...path.slice(1, -1),
      meet(edge.end, path.at(-1)!, path.at(-2)!),
    ];
    const points = path.map(turnBack);
    const drawing = connect(
      points,
      edge.stroke ?? 'normal',
      edge.marks ?? endsOf(edge.type),
      emphasis,
      edge.color,
    );
    const { pieces } = drawing;
    if (model.round && drawing.lines.length === pieces.length) {
      const bent = round(drawing.lines);
      drawing.lines = bent.lines;
      corners.push(...bent.corners);
    }
    lines.push(...drawing.lines);
    heads.push(...drawing.heads);
    edge.counts?.forEach((text, last) => {
      if (!text) return;
      const [end, next] = last ? [points.at(-1)!, points.at(-2)!] : points;
      const near = shorten(end, next, 24);
      const upright = Math.abs(next.x - end.x) < 1;
      const wide = text.length * 4.5 + 14;
      labels.push({ x: near.x + (upright ? wide : 0), y: near.y - (upright ? 0 : 14), text });
    });
    if (edge.text) {
      // after the bend below a diamond, so that each way out has its words to itself
      const bent = (a.diamond || b.diamond) && path.length === 4 && path[3].y > path[0].y;
      const long = bent
        ? pieces[2]
        : pieces.reduce((best, piece) => (piece.length > best.length ? piece : best));
      labels.push({
        x: long.x + (Math.cos(long.angle) * long.length) / 2,
        y: long.y + (Math.sin(long.angle) * long.length) / 2 + twin * 20,
        text: words(edge.text, edge.labelType),
      });
    }
  }

  // lines that go round the outside can reach past what dagre measured
  const ends = lines.flatMap((line) => [
    line,
    {
      x: line.x + Math.cos(line.angle) * line.length,
      y: line.y + Math.sin(line.angle) * line.length,
    },
  ]);
  const room = (side: 'x' | 'y', dagreSize = 0) => {
    const values = ends.map((point) => point[side]);
    const shift = Math.max(0, 12 - Math.min(12, ...values));
    const full = Number.isFinite(dagreSize) ? dagreSize : 0;
    return { shift, length: Math.max(full, ...values.map((value) => value + 12)) + shift };
  };
  for (const { id } of bars) if (nodes[id]) nodes[id] = { ...nodes[id], stretch: true, fill: true };
  for (const vertex of model.vertices)
    if (vertex.color && nodes[vertex.id])
      nodes[vertex.id] = { ...nodes[vertex.id], color: vertex.color };
  const across = room('x', width);
  const down = room('y', height);
  // dagre keeps room for words beside the lines that are written on them here, which leaves more
  // paper on one side than on the other: cut both to the narrower, so the drawing sits in the middle
  const reach = [
    ...Object.values(nodes).map((box) => [box.x, box.x + box.width]),
    ...groups.map((box) => [box.x, box.x + box.width]),
    ...ends.map(({ x }) => [x - 12, x + 12]),
    ...labels.map(({ x, text }) => {
      // the widest of its lines: a letter of an East Asian script is about twice a Latin one
      const half = Math.max(
        ...text.split('\n').map((line) => line.length + (line.match(/[^\x20-\x7e]/g)?.length ?? 0)),
      );
      return [x - half * 5 - 6, x + half * 5 + 6];
    }),
  ];
  const before = Math.min(...reach.map(([from]) => from)) + across.shift;
  const after = across.length - Math.max(...reach.map(([, to]) => to)) - across.shift;
  const spare = Number.isFinite(before + after) ? Math.max(0, Math.min(before, after)) : 0;
  const left = Number.isFinite(before) ? before - spare : 0;
  const right = Number.isFinite(after) ? after - spare : 0;
  const move = <T extends Point>(item: T): T => ({
    ...item,
    x: item.x + across.shift - left,
    y: item.y + down.shift,
  });
  return {
    width: across.length - left - right,
    height: down.length,
    nodes: Object.fromEntries(Object.entries(nodes).map(([id, box]) => [id, move(box)])),
    groups: groups.map(move),
    lines: lines.map(move),
    heads: heads.map(move),
    labels: labels.map(move),
    corners: corners.map(move),
  };
}
