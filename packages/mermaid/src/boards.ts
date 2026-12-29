/** The diagrams that are columns: a journey, a timeline, a kanban board. */
import { TURN, type Diagram } from './diagram';
import {
  cast,
  connect,
  endsOf,
  hue,
  words,
  type FlowModel,
  type Placed,
  type Size,
} from './layout';

const empty = (): Placed => ({
  width: 0,
  height: 0,
  nodes: {},
  groups: [],
  lines: [],
  heads: [],
  labels: [],
});

const widest = (sizes: Record<string, Size>) =>
  Math.max(120, ...Object.values(sizes).map((size) => size.width));

type Journey = {
  title?: string;
  tasks: { name: string; score: number; people: string[]; section?: string }[];
};

/** The people in each task, standing higher the better it went. */
export const journey = (model: Journey): Diagram => {
  const who = cast(model.tasks.flatMap((task) => task.people));
  return {
    title: model.title,
    nodes: model.tasks.flatMap((task, i) => [
      ...(task.section && task.section !== model.tasks[i - 1]?.section
        ? [{ id: `s:${i}`, text: task.section, kind: 'bare' as const }]
        : []),
      {
        id: `a:${i}`,
        text: `${task.score}/5 ${task.people.join(', ')}`,
        kind: 'actor' as const,
        who: task.people.length ? task.people.map(who) : undefined,
      },
      { id: `t:${i}`, text: task.name },
    ]),
    text: model.tasks.map((task) =>
      `${task.section ?? ''} ${task.name}: ${task.score}/5 (${task.people.join(', ')})`.trim(),
    ),
    place: (sizes) => {
      const placed = empty();
      const column = widest(sizes);
      const head = Math.max(0, ...Object.keys(sizes).flatMap((id) => (id[0] === 's' ? [28] : [])));
      const actor = Math.max(...model.tasks.map((_, i) => sizes[`a:${i}`].height));
      const base = head + actor + 4 * 28 + 24;
      model.tasks.forEach((_, i) => {
        const x = 12 + i * (column + 16);
        const task = sizes[`t:${i}`];
        const person = sizes[`a:${i}`];
        const y = head + (5 - Math.max(1, Math.min(5, model.tasks[i].score))) * 28;
        if (sizes[`s:${i}`])
          placed.nodes[`s:${i}`] = { ...sizes[`s:${i}`], x, y: 0, width: column, stretch: true };
        placed.nodes[`a:${i}`] = { ...person, x: x + (column - person.width) / 2, y };
        placed.nodes[`t:${i}`] = { ...task, x, y: base, width: column, stretch: true };
        placed.lines.push({
          x: x + column / 2,
          y: y + person.height,
          length: base - y - person.height,
          angle: Math.PI / 2,
          stroke: 'dotted',
        });
      });
      placed.width = 12 + model.tasks.length * (column + 16);
      placed.height = base + Math.max(...model.tasks.map((_, i) => sizes[`t:${i}`].height)) + 12;
      return placed;
    },
  };
};

type Column = { frame?: string; head?: string; over?: string; items: string[]; color?: string };

/** Side by side, or one under another when the page is too narrow for that. */
const columns = (
  list: Column[],
  sizes: Record<string, Size>,
  room: number,
  axis: boolean,
): Placed => {
  const placed = empty();
  const width = widest(sizes);
  const framed = list.some((c) => c.frame !== undefined);
  const step = width + (framed ? 40 : 24);
  const stacked = (list.length * step + 24) * TURN > room;
  const over = list.some((c) => c.over) && !stacked ? 32 : 0;
  let x = 12;
  let y = 12;
  let bottom = 0;
  const middles: number[] = [];
  for (const column of list) {
    const top = stacked ? y : 12;
    let at = top + (stacked ? 0 : over);
    const left = x + (framed ? 8 : 0);
    const put = (id: string, gap = 10) => {
      placed.nodes[id] = {
        ...sizes[id],
        x: left,
        y: at,
        width,
        stretch: true,
        color: column.color,
      };
      at += sizes[id].height + gap;
    };
    if (column.over) {
      if (stacked) put(column.over);
      else
        placed.nodes[column.over] = { ...sizes[column.over], x: left, y: 12, color: column.color };
    }
    if (framed) at += 36;
    if (column.head) {
      middles.push(at + sizes[column.head].height / 2);
      put(column.head, 20);
    }
    column.items.forEach((id) => put(id));
    if (framed) {
      placed.groups.push({ x, y: top, width: width + 16, height: at - top, title: column.frame! });
      at += 8;
    }
    bottom = Math.max(bottom, at);
    if (stacked) y = at + 12;
    else x += step;
  }
  // the line the periods hang on
  const arrow = axis && !stacked && middles.length > 1;
  if (arrow) {
    const end = { x: list.length * step + 20, y: middles[0] };
    const line = connect([{ x: 12, y: middles[0] }, end], 'normal', endsOf('arrow_point'));
    placed.lines.push(...line.lines);
    placed.heads.push(...line.heads);
  }
  placed.width = stacked ? width + (framed ? 40 : 24) : list.length * step + (arrow ? 28 : 12);
  placed.height = bottom + 12;
  return placed;
};

type Timeline = {
  title?: string;
  sections: { text: string }[];
  periods: { text: string; section?: number; events: { text: string }[] }[];
};

export const timeline = (model: Timeline): Diagram => {
  const nodes: FlowModel['vertices'] = [];
  // a colour a section, so that its periods read as one
  const sections = [...new Set(model.periods.map((period) => period.section ?? -1))];
  const list = model.periods.map((period, i) => {
    const color = sections.length > 1 ? hue(sections.indexOf(period.section ?? -1)) : undefined;
    const section =
      period.section !== model.periods[i - 1]?.section
        ? model.sections[period.section ?? -1]?.text
        : undefined;
    if (section) nodes.push({ id: `s:${i}`, text: section, kind: 'bare', color });
    nodes.push({ id: `p:${i}`, text: period.text, color });
    period.events.forEach((event, j) =>
      nodes.push({ id: `e:${i}:${j}`, text: event.text, kind: 'note', color }),
    );
    return {
      color,
      over: section ? `s:${i}` : undefined,
      head: `p:${i}`,
      items: period.events.map((_, j) => `e:${i}:${j}`),
    };
  });
  return {
    title: model.title,
    nodes,
    text: model.periods.map(
      (period) => `${words(period.text)}: ${period.events.map((e) => words(e.text)).join(', ')}`,
    ),
    place: (sizes, room) => columns(list, sizes, room, true),
  };
};

type Kanban = {
  title?: string;
  items: { label: string; assigned?: string; ticket?: string; priority?: string }[];
  columns: { item: number; cards: number[] }[];
};

export const kanban = (model: Kanban): Diagram => ({
  title: model.title,
  nodes: model.columns.flatMap((column) =>
    column.cards.map((card) => {
      const { label, ticket, assigned, priority } = model.items[card];
      const about = [ticket, assigned, priority].filter(Boolean).join(' · ');
      return { id: `c:${card}`, text: label, kind: 'note', rows: about ? [about] : undefined };
    }),
  ) as FlowModel['vertices'],
  text: model.columns.map(
    (column) =>
      `${model.items[column.item].label}: ${column.cards.map((c) => model.items[c].label).join(', ')}`,
  ),
  place: (sizes, room) =>
    columns(
      model.columns.map((column) => ({
        frame: words(model.items[column.item].label),
        items: column.cards.map((card) => `c:${card}`),
      })),
      sizes,
      room,
      false,
    ),
});
