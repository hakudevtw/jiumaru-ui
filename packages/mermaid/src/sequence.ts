import type { Diagram } from './diagram';
import { cast, connect, words, type Line, type Placed } from './layout';

type Statement =
  | { kind: 'message'; from: string; to: string; text: string; arrow: string }
  | { kind: 'note'; participants: string[]; text: string }
  // drawn as if they were not there: an activation, a number, a coloured background
  | { kind: 'activation' | 'autonumber' }
  | { kind: 'rect'; statements: Statement[] }
  | {
      kind: 'fragment';
      fragment: string;
      sections: { label?: string; statements: Statement[] }[];
    };

type Sequence = {
  title?: string;
  participants: { id: string; label: string; kind: string }[];
  statements: Statement[];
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
            ? xs[column(s.from)] + 56 + wide(words(s.text))
            : 0,
        ),
      );
      const tall = Math.max(...heads.map((size) => size.height));

      const placed: Placed = {
        width,
        height: 0,
        nodes: {},
        groups: [],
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
      const walk = (statements: Statement[], depth: number) => {
        for (const s of statements) {
          if (s.kind === 'message') {
            const from = xs[column(s.from)];
            const to = xs[column(s.to)];
            const stroke = s.arrow.includes('dotted') ? 'dotted' : 'normal';
            const mark = [{ kind: s.arrow.includes('cross') ? 'cross' : 'arrow' } as const];
            const marks = {
              start: s.arrow.startsWith('bidirectional') ? mark : undefined,
              end: s.arrow.includes('open') ? undefined : mark,
            };
            const self = from === to;
            placed.labels.push({
              x: self ? from + 40 + wide(words(s.text)) / 2 : (from + to) / 2,
              y: y + (self ? 22 : 8),
              text: words(s.text),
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
          } else if (s.kind === 'note') {
            const id = `n:${noted++}`;
            const size = sizes[id];
            const over = s.participants.map((p) => xs[column(p)]);
            const middle = (Math.min(...over) + Math.max(...over)) / 2;
            placed.nodes[id] = { ...size, x: Math.max(0, middle - size.width / 2), y };
            y += size.height + 16;
          } else if (s.kind === 'rect') {
            walk(s.statements, depth);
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
      // lifelines first, so that everything else is drawn over them
      placed.lines.unshift(...xs.map((x) => line(x, tall, x, y + 8, 'dotted')));
      placed.height = y + 16;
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
