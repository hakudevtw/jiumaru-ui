import type { Diagram } from './diagram';
import { cast, connect, words, type HeadKind, type Line, type Placed } from './layout';

type Statement =
  | {
      kind: 'message';
      from: string;
      to: string;
      text: string;
      arrow: string;
      /** Whether the one called starts to be busy with this message, or the caller stops. */
      activation?: string;
    }
  | { kind: 'note'; participants: string[]; text: string; placement?: string }
  | { kind: 'activation'; participant: string; active: boolean }
  | { kind: 'autonumber'; visible?: boolean; start?: number; step?: number }
  | { kind: 'rect'; color?: string; statements: Statement[] }
  | {
      kind: 'fragment';
      fragment: string;
      sections: { label?: string; statements: Statement[] }[];
    };

type Sequence = {
  title?: string;
  participants: { id: string; label: string; kind: string }[];
  boxes?: { label?: string; participants: string[]; color?: string }[];
  statements: Statement[];
};

// half the width of the bar on the line of someone who is busy
const BUSY = 5;

// a call waits for its answer, and its head is solid; one that does not wait has an open head
const headOf = (arrow: string): HeadKind | undefined => {
  if (arrow.includes('open')) return undefined;
  if (arrow.includes('cross')) return 'cross';
  return arrow.includes('point') ? 'arrow' : 'triangle-fill';
};

// who calls when the text names nobody: ZenUML shows a figure for it
const STARTER = '_STARTER_';

/** Roughly how wide words are before they are on the page: a CJK letter is nearly twice a Latin one. */
const wide = (text: string) =>
  text.split('').reduce((sum, letter) => sum + (letter.charCodeAt(0) > 0x2e7f ? 15 : 8), 0);

const flat = (statements: Statement[]): Statement[] =>
  statements.flatMap((s) => {
    if (s.kind === 'rect') return flat(s.statements);
    if (s.kind !== 'fragment') return [s];
    return [s, ...s.sections.flatMap((section) => flat(section.statements))];
  });

export const sequence = (model: Sequence): Diagram => {
  const all = flat(model.statements);
  const notes = all.filter((s) => s.kind === 'note');
  const column = (id: string) => model.participants.findIndex((p) => p.id === id);
  const label = (id: string) => model.participants[column(id)]?.label ?? id;
  // someone with a name comes before the one ZenUML adds
  const actors = model.participants.filter((p) => p.kind === 'actor').map((p) => p.id);
  const who = cast([...actors.filter((id) => id !== STARTER), ...actors]);
  return {
    title: model.title,
    nodes: [
      ...model.participants.map((p) => ({
        id: `p:${p.id}`,
        text: p.label,
        kind: p.kind === 'actor' ? ('actor' as const) : undefined,
        type: p.kind,
        who: [who(p.id)],
      })),
      ...notes.map((note, i) => ({ id: `n:${i}`, text: note.text, kind: 'note' as const })),
    ],
    text: all.flatMap((s) =>
      s.kind === 'message' ? [`${label(s.from)} → ${label(s.to)}: ${words(s.text)}`] : [],
    ),
    place: (sizes) => {
      const heads = model.participants.map((p) => sizes[`p:${p.id}`]);
      // each gap holds the boxes either side of it and the longest message across it
      const gaps = heads
        .slice(1)
        .map((size, i) => Math.max(120, (size.width + heads[i].width) / 2 + 32));
      for (const s of all) {
        if (s.kind !== 'message') continue;
        const [a, b] = [column(s.from), column(s.to)].sort((x, y) => x - y);
        const need = (wide(words(s.text)) + 48) / Math.max(1, b - a);
        const span = a === b ? [a] : Array.from({ length: b - a }, (_, i) => a + i);
        for (const i of span) if (i < gaps.length) gaps[i] = Math.max(gaps[i], need);
      }
      const pad = 24;
      const xs = heads.map(
        (_, i) => pad + heads[0].width / 2 + gaps.slice(0, i).reduce((sum, gap) => sum + gap, 0),
      );
      const last = xs.length - 1;
      // a call to oneself is written to the right of its line, past the last one if need be
      const width = Math.max(
        xs[last] + heads[last].width / 2 + pad + 32,
        ...all.map((s) =>
          s.kind === 'message' && s.from === s.to
            ? xs[column(s.from)] + 76 + wide(words(s.text))
            : 0,
        ),
      );
      const boxes = model.boxes ?? [];
      // a box round some of them has its name over their heads
      const top = boxes.length ? 36 : 0;
      const tall = top + Math.max(...heads.map((size) => size.height));

      const placed: Placed = {
        width,
        height: 0,
        nodes: {},
        groups: [],
        fills: [],
        lines: [],
        heads: [],
        labels: [],
      };
      model.participants.forEach((p, i) => {
        const size = heads[i];
        placed.nodes[`p:${p.id}`] = { ...size, x: xs[i] - size.width / 2, y: tall - size.height };
      });
      const line = (x1: number, y1: number, x2: number, y2: number, stroke = 'normal'): Line => ({
        x: x1,
        y: y1,
        length: Math.hypot(x2 - x1, y2 - y1),
        angle: Math.atan2(y2 - y1, x2 - x1),
        stroke,
      });

      let y = tall + 16;
      let noted = 0;
      let numbered: { at: number; step: number } | undefined;
      const busy = model.participants.map((): number[] => []);
      const start = (id: string, from: number) => busy[column(id)]?.push(from);
      const stop = (id: string, to: number) => {
        const at = column(id);
        const from = busy[at]?.pop();
        if (from === undefined) return;
        // busy with something else at the same time: a little to the side
        const x = xs[at] + busy[at].length * BUSY;
        const box = { x: x - BUSY, y: from, width: BUSY * 2, height: Math.max(12, to - from) };
        // over the line of the one it stands on, and inside its own four
        placed.fills!.push({
          x: box.x + 1,
          y: from + 1,
          width: box.width - 2,
          height: box.height - 2,
          color: 'var(--sk-bg)',
          over: true,
        });
        bars.push(
          line(x - BUSY, from, x - BUSY, from + box.height),
          line(x + BUSY, from, x + BUSY, from + box.height),
          line(x - BUSY, from, x + BUSY, from),
          line(x - BUSY, from + box.height, x + BUSY, from + box.height),
        );
      };
      const bars: Line[] = [];
      const walk = (statements: Statement[], depth: number) => {
        for (const s of statements) {
          if (s.kind === 'message') {
            const text = numbered ? `${numbered.at}. ${words(s.text)}`.trim() : words(s.text);
            if (numbered) numbered.at += numbered.step;
            const way = Math.sign(column(s.to) - column(s.from));
            if (s.activation === 'activate') start(s.to, y + 24);
            // up to the edge of the bar of someone busy
            const edge = (id: string, side: number) => {
              const deep = busy[column(id)].length;
              if (!deep) return 0;
              return side > 0 ? BUSY * deep : -BUSY;
            };
            const from = xs[column(s.from)] + edge(s.from, way || 1);
            const to = xs[column(s.to)] + edge(s.to, -way || 1);
            const stroke = s.arrow.includes('dotted') ? 'dotted' : 'normal';
            const kind = headOf(s.arrow);
            const mark = kind && [{ kind }];
            const marks = {
              start: s.arrow.startsWith('bidirectional') ? mark : undefined,
              end: mark,
            };
            const self = s.from === s.to;
            placed.labels.push({
              x: self ? from + 40 + wide(text) / 2 : (from + to) / 2,
              y: y + (self ? 22 : 8),
              text,
              clear: Math.abs(column(s.to) - column(s.from)) === 1,
            });
            y += 24;
            if (self) {
              const loop = [
                { x: from, y: y - 16 },
                { x: from + 32, y: y - 16 },
                { x: from + 32, y: y + 12 },
                { x: from, y: y + 12 },
              ];
              const drawing = connect(loop, stroke, marks);
              placed.lines.push(...drawing.lines);
              placed.heads.push(...drawing.heads);
              y += 32;
            } else {
              const drawing = connect(
                [
                  { x: from, y },
                  { x: to, y },
                ],
                stroke,
                marks,
              );
              placed.lines.push(...drawing.lines);
              placed.heads.push(...drawing.heads);
              y += 28;
            }
            if (s.activation === 'deactivate') stop(s.from, y - (self ? 20 : 28));
          } else if (s.kind === 'activation') {
            // from the message before it
            if (s.active) start(s.participant, y - 28);
            else stop(s.participant, y - 20);
          } else if (s.kind === 'autonumber') {
            numbered = s.visible === false ? undefined : { at: s.start ?? 1, step: s.step ?? 1 };
          } else if (s.kind === 'note') {
            const id = `n:${noted++}`;
            const over = s.participants.map((p) => xs[column(p)]);
            // over several people, it reaches a little past the lines of the outer two
            const reach = Math.max(...over) - Math.min(...over);
            const size = reach
              ? { ...sizes[id], width: Math.max(sizes[id].width, reach + 40), stretch: true }
              : sizes[id];
            const middle = (Math.min(...over) + Math.max(...over)) / 2;
            const aside = { left: -size.width / 2 - 12, right: size.width / 2 + 12 };
            const x = middle - size.width / 2 + (aside[s.placement as 'left'] ?? 0);
            placed.nodes[id] = { ...size, x: Math.max(0, x), y };
            placed.width = Math.max(placed.width, x + size.width + 8);
            y += size.height + 16;
          } else if (s.kind === 'rect') {
            const from = y;
            walk(s.statements, depth);
            const color = s.color && CSS.supports('color', s.color) ? s.color : 'var(--sk-ink)';
            const inset = 8 + depth * 8;
            placed.fills!.unshift({
              x: inset,
              y: from - 6,
              width: width - inset * 2,
              height: y - from + 4,
              color: `color-mix(in oklab, ${color} 14%, transparent)`,
            });
            y += 8;
          } else if (s.kind === 'fragment') {
            const top = y;
            const inset = 8 + depth * 8;
            const frame = { x: inset, y: top, width: width - inset * 2, height: 0 };
            y += 36;
            s.sections.forEach((section, i) => {
              const title = words(section.label ?? '');
              if (i > 0) {
                placed.lines.push(line(frame.x, y, frame.x + frame.width, y, 'dotted'));
                if (title) placed.labels.push({ x: frame.x + 40, y: y + 14, text: title });
                y += 28;
              }
              walk(section.statements, depth + 1);
            });
            placed.groups.push({
              ...frame,
              height: y - top,
              title: `${s.fragment}　${words(s.sections[0]?.label ?? '')}`.trim(),
            });
            y += 16;
          }
        }
      };
      walk(model.statements, 0);
      busy.forEach((list, i) => {
        while (list.length) stop(model.participants[i].id, y);
      });
      // lifelines first, so that everything else is drawn over them
      placed.lines.unshift(...xs.map((x) => line(x, tall, x, y + 8, 'dotted')));
      placed.lines.push(...bars);
      for (const box of boxes) {
        const inside = box.participants.map(column).filter((i) => i >= 0);
        if (!inside.length) continue;
        const [first, end] = [Math.min(...inside), Math.max(...inside)];
        const x = xs[first] - heads[first].width / 2 - 10;
        const color = box.color && CSS.supports('color', box.color) ? box.color : undefined;
        placed.groups.unshift({
          x,
          y: 0,
          width: xs[end] + heads[end].width / 2 + 10 - x,
          height: y + 16,
          title: words(box.label),
          paper: color && `color-mix(in oklab, ${color} 14%, var(--sk-bg))`,
        });
      }
      placed.height = y + 24;
      return placed;
    },
  };
};

type Zen = {
  kind: string;
  from?: string;
  to?: string;
  label?: string;
  method?: string;
  args?: string;
  assignee?: string;
  fragment?: string;
  statements?: Zen[];
  sections?: { label?: string; statements: Zen[] }[];
};

/** ZenUML nests its calls; told one after another, it is a sequence diagram. */
export const zenuml = (model: {
  title?: string;
  participants: Sequence['participants'];
  statements: Zen[];
}): Diagram => {
  let started = false;
  const turn = (s: Zen): Statement[] => {
    if (s.kind === 'fragment')
      return [
        {
          kind: 'fragment',
          fragment: s.fragment!,
          sections: s.sections!.map(({ label, statements }) => ({
            label,
            statements: statements.flatMap(turn),
          })),
        },
      ];
    const inside = (s.statements ?? []).flatMap(turn);
    if (!s.from || !s.to) return inside;
    started ||= s.from === STARTER || s.to === STARTER;
    const call = s.method ? `${s.method}(${s.args ?? ''})` : s.kind === 'create' ? '«new»' : '';
    const text = s.label ?? (s.assignee ? `${s.assignee} = ${call}` : call);
    const back = s.kind === 'return' || s.kind === 'create';
    const arrow = back ? 'dotted' : 'solid';
    return [{ kind: 'message', from: s.from, to: s.to, text, arrow }, ...inside];
  };
  const statements = model.statements.flatMap(turn);
  const starter = { id: STARTER, label: '', kind: 'actor' };
  return sequence({
    title: model.title,
    participants: started ? [starter, ...model.participants] : model.participants,
    statements,
  });
};
