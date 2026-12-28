/** The diagrams that are boxes joined by lines: each is turned into a flowchart's model. */
import { flow, type Diagram } from './diagram';
import { hue, type Mark } from './layout';

type State = {
  direction?: string;
  title?: string;
  states: { id: string; kind: string; descriptions?: string[]; parent?: string }[];
  transitions: { from: string; to: string; label?: string }[];
  notes: { target: string; text: string }[];
};

export const state = (model: State): Diagram => {
  const composite = model.states.filter((s) => s.kind === 'composite');
  const depth = (id?: string): number =>
    id ? 1 + depth(model.states.find((s) => s.id === id)?.parent) : 0;
  return flow({
    direction: model.direction,
    title: model.title,
    vertices: [
      ...model.states
        .filter((s) => s.kind !== 'composite')
        .map((s) => ({
          id: s.id,
          text: s.kind === 'plain' ? s.descriptions?.join('\n') || s.id : ' ',
          kind: s.kind === 'start' || s.kind === 'end' ? (s.kind as 'start' | 'end') : undefined,
          type: s.kind === 'choice' ? 'diamond' : undefined,
        })),
      ...model.notes.map((note, i) => ({
        id: `note:${i}`,
        text: note.text,
        kind: 'note' as const,
      })),
    ],
    edges: [
      ...model.transitions.map((t) => ({ start: t.from, end: t.to, text: t.label })),
      ...model.notes.map((note, i) => ({
        start: note.target,
        end: `note:${i}`,
        stroke: 'dotted',
        type: 'arrow_open',
      })),
    ],
    // inner frames first, so that an outer one can be drawn round them
    subgraphs: composite
      .sort((a, b) => depth(b.id) - depth(a.id))
      .map((group) => ({
        id: group.id,
        title: group.descriptions?.[0] ?? group.id,
        nodes: model.states.filter((s) => s.parent === group.id).map((s) => s.id),
      })),
  });
};

type Er = {
  direction?: string;
  title?: string;
  entities: {
    name: string;
    alias?: string;
    attributes: { type: string; name: string; keys: string[] }[];
  }[];
  relationships: {
    from: { name: string; cardinality: string };
    to: { name: string; cardinality: string };
    identifying: boolean;
    label?: string;
  }[];
};

const MANY: Record<string, string> = {
  onlyOne: '1',
  zeroOrOne: '0..1',
  oneOrMore: '1..*',
  zeroOrMore: '0..*',
};

// the same in marks: a crow's foot is many, a stroke is one, a circle is none
const FEET: Record<string, Mark[]> = {
  onlyOne: [
    { kind: 'bar', back: 8 },
    { kind: 'bar', back: 14 },
  ],
  zeroOrOne: [
    { kind: 'bar', back: 8 },
    { kind: 'circle', back: 17 },
  ],
  oneOrMore: [{ kind: 'many' }, { kind: 'bar', back: 17 }],
  zeroOrMore: [{ kind: 'many' }, { kind: 'circle', back: 15 }],
};

export const er = (model: Er): Diagram =>
  flow({
    direction: model.direction,
    title: model.title,
    vertices: model.entities.map((entity) => ({
      id: entity.name,
      text: entity.alias || entity.name,
      rows: entity.attributes.map((a) => `${a.type} ${a.name} ${a.keys.join(', ')}`.trim()),
    })),
    edges: model.relationships.map((r) => ({
      start: r.from.name,
      end: r.to.name,
      marks: { start: FEET[r.from.cardinality], end: FEET[r.to.cardinality] },
      stroke: r.identifying ? 'normal' : 'dotted',
      text: r.label,
      alt: [MANY[r.from.cardinality], r.label, MANY[r.to.cardinality]].filter(Boolean).join('  '),
    })),
    subgraphs: [],
    // two feet and a name share each line, and need a length of it between them
    ranksep: 112,
  });

type Member = {
  visibility: string;
  name: string;
  parameters: string;
  returnType: string;
};

type Class = {
  direction?: string;
  title?: string;
  classes: {
    id: string;
    label: string;
    annotations: string[];
    attributes: Member[];
    methods: Member[];
  }[];
  relations: {
    start: { id: string; type: string };
    end: { id: string; type: string };
    line: string;
    label?: string;
  }[];
  /** The names at the end of a `()--` line: not classes, but lines still go to them. */
  interfaces?: { id: string; label: string }[];
};

const ENDS: Record<string, Mark[]> = {
  composition: [{ kind: 'diamond-fill' }],
  aggregation: [{ kind: 'diamond' }],
  extension: [{ kind: 'triangle' }],
  dependency: [{ kind: 'arrow' }],
  association: [{ kind: 'arrow' }],
  lollipop: [{ kind: 'circle' }],
};

export const classes = (model: Class): Diagram =>
  flow({
    direction: model.direction,
    title: model.title,
    vertices: [
      ...model.classes.map((c) => ({
        id: c.id,
        text: [...c.annotations.map((a) => `«${a}»`), c.label].join('\n'),
        rows: [
          ...c.attributes.map((m) => `${m.visibility}${m.name}`),
          ...c.methods.map((m) =>
            `${m.visibility}${m.name}(${m.parameters}) ${m.returnType}`.trim(),
          ),
        ],
      })),
      ...(model.interfaces ?? []).map((i) => ({ id: i.id, text: i.label, kind: 'bare' as const })),
    ],
    edges: model.relations.map((r) => ({
      start: r.start.id,
      end: r.end.id,
      stroke: r.line === 'dotted' ? 'dotted' : 'normal',
      marks: { start: ENDS[r.start.type], end: ENDS[r.end.type] },
      text: r.label,
      alt: [r.start.type, r.label, r.end.type].filter((word) => word && word !== 'none').join(' '),
    })),
    subgraphs: [],
  });

type Mindmap = { title?: string; nodes: { label: string; children: number[] }[] };

export const mindmap = (model: Mindmap): Diagram => {
  // each branch off the middle has a colour, and hands it down
  const colors: (string | undefined)[] = [];
  const paint = (at: number, color: string) => {
    colors[at] = color;
    model.nodes[at].children.forEach((child) => paint(child, color));
  };
  model.nodes[0]?.children.forEach((child, i) => paint(child, hue(i + 1)));
  return flow(
    {
      direction: 'LR',
      title: model.title,
      vertices: model.nodes.map((node, i) => ({
        id: String(i),
        text: node.label,
        color: colors[i],
      })),
      edges: model.nodes.flatMap((node, i) =>
        node.children.map((child) => ({
          start: String(i),
          end: String(child),
          type: 'arrow_open',
          color: colors[child],
        })),
      ),
      subgraphs: [],
      round: true,
    },
    false,
  );
};
