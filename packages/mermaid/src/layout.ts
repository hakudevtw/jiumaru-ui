import dagre from '@dagrejs/dagre';

/** What this package reads of Mermaid's flowchart model. */
export type FlowModel = {
  direction?: string;
  vertices: { id: string; text?: string; type?: string }[];
  edges: { start: string; end: string; type?: string; stroke?: string; text?: string }[];
  subgraphs: { id: string; title?: string; nodes: string[] }[];
};

export type Size = { width: number; height: number };
type Point = { x: number; y: number };
type Box = Point & Size;

export type Line = Point & { length: number; angle: number; stroke: string };
export type Head = Point & { angle: number };
export type Placed = {
  width: number;
  height: number;
  nodes: Record<string, Box>;
  groups: (Box & { title: string })[];
  lines: Line[];
  heads: Head[];
  labels: (Point & { text: string })[];
};

export const words = (text = '') => text.replace(/<br\s*\/?>/gi, '\n').trim();

const center = (box: Box) => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 });

/** Right angles from one box to another, for a chart that reads downwards. */
const route = (a: Box, b: Box): Point[] => {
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
  // one above the other: straight down
  const left = Math.max(a.x, b.x);
  const right = Math.min(a.x + a.width, b.x + b.width);
  if (right - left > 24) {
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
    { x: to.x, y: from.y },
    { x: to.x, y: b.y },
  ];
};

const PAD = 28;
const TITLE = 24;
// room round the drawing for the lines that go back up
const MARGIN = 40;

export function place(model: FlowModel, sizes: Record<string, Size>): Placed {
  const sideways = model.direction === 'LR' || model.direction === 'RL';
  const reversed = model.direction === 'BT' || model.direction === 'RL';
  const graph = new dagre.graphlib.Graph({ compound: true, multigraph: true });
  graph.setGraph({
    rankdir: sideways ? (reversed ? 'RL' : 'LR') : reversed ? 'BT' : 'TB',
    nodesep: 40,
    // a frame reaches into the gap on both sides of it
    ranksep: model.subgraphs.length ? 80 : 56,
    marginx: MARGIN,
    marginy: MARGIN,
  });
  graph.setDefaultEdgeLabel(() => ({}));
  const groupIds = new Set(model.subgraphs.map((group) => group.id));
  for (const { id } of model.vertices) if (!groupIds.has(id)) graph.setNode(id, { ...sizes[id] });
  for (const group of model.subgraphs) graph.setNode(group.id, {});
  for (const group of model.subgraphs)
    for (const id of group.nodes) if (graph.hasNode(id)) graph.setParent(id, group.id);
  model.edges.forEach((edge, i) => {
    // dagre cannot join a subgraph; such a line is still drawn, to the subgraph's frame
    if (groupIds.has(edge.start) || groupIds.has(edge.end)) return;
    const size = edge.text ? { width: words(edge.text).length * 14, height: 20 } : {};
    graph.setEdge(edge.start, edge.end, size, String(i));
  });
  dagre.layout(graph);

  const boxes: Record<string, Box> = {};
  for (const id of graph.nodes()) {
    if (groupIds.has(id)) continue;
    const { x, y } = graph.node(id);
    const { width, height } = sizes[id];
    boxes[id] = { x: x - width / 2, y: y - height / 2, width, height };
  }
  const nodes = { ...boxes };

  // inner subgraphs come first in Mermaid's list, so their frames exist when the outer one needs them
  const groups: Placed['groups'] = [];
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
    groups.push({ ...frame, title: words(group.title) });
  }

  // route as if the chart read downwards, then turn the result back
  const turnBox = ({ x, y, width, height }: Box): Box => {
    const box = sideways ? { x: y, y: x, width: height, height: width } : { x, y, width, height };
    return reversed ? { ...box, y: -box.y - box.height } : box;
  };
  const turnBack = ({ x, y }: Point): Point => {
    const down = reversed ? -y : y;
    return sideways ? { x: down, y: x } : { x, y: down };
  };

  const lines: Line[] = [];
  const heads: Head[] = [];
  const labels: Placed['labels'] = [];
  for (const edge of model.edges) {
    const a = boxes[edge.start];
    const b = boxes[edge.end];
    if (!a || !b || a === b || edge.stroke === 'invisible') continue;
    const points = route(turnBox(a), turnBox(b)).map(turnBack);
    const stroke = edge.stroke ?? 'normal';
    const pieces = points.slice(1).map((to, i) => {
      const from = points[i];
      return {
        x: from.x,
        y: from.y,
        length: Math.hypot(to.x - from.x, to.y - from.y),
        angle: Math.atan2(to.y - from.y, to.x - from.x),
        stroke,
      };
    });
    lines.push(...pieces);
    if (edge.text) {
      const long = pieces.reduce((best, piece) => (piece.length > best.length ? piece : best));
      labels.push({
        x: long.x + (Math.cos(long.angle) * long.length) / 2,
        y: long.y + (Math.sin(long.angle) * long.length) / 2,
        text: words(edge.text),
      });
    }
    const type = edge.type ?? '';
    if (type !== 'arrow_open') heads.push({ ...points.at(-1)!, angle: pieces.at(-1)!.angle });
    if (type.startsWith('double_')) heads.push({ ...points[0], angle: pieces[0].angle + Math.PI });
  }

  const size = graph.graph();
  return {
    width: size.width ?? 0,
    height: size.height ?? 0,
    nodes,
    groups,
    lines,
    heads,
    labels,
  };
}
