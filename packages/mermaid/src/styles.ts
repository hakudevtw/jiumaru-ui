/** The colours a flowchart's `classDef`, `class`, `style` and `linkStyle` ask for. */
import type { FlowModel } from './layout';

type Styled = { id: string; styles?: string[]; classes?: string[] };
export type StyledModel = Omit<FlowModel, 'vertices' | 'edges' | 'subgraphs'> & {
  vertices: (FlowModel['vertices'][number] & Styled)[];
  edges: (FlowModel['edges'][number] & { style?: string[] })[];
  subgraphs?: (FlowModel['subgraphs'][number] & Styled)[];
  classes?: { id: string; styles: string[] }[];
};

const read = (styles: string[] = []) =>
  Object.fromEntries(
    styles.flatMap((style) => {
      const at = style.indexOf(':');
      return at < 0 ? [] : [[style.slice(0, at).trim(), style.slice(at + 1).trim()]];
    }),
  );

// only a colour: a diagram may come from anyone, and `url(…)` in a fill would have the page fetch it
const colour = (value?: string) => (value && CSS.supports('color', value) ? value : undefined);

export const styled = (model: StyledModel): FlowModel => {
  const named = new Map(model.classes?.map((one) => [one.id, one.styles]));
  // the default class first, then the box's own classes, then its own style
  const of = ({ id, styles = [], classes = [] }: Styled) =>
    read([
      ...(named.get('default') ?? []),
      ...classes.flatMap((name) => named.get(name) ?? []),
      // a subgraph's `style` comes on a box of the same name
      ...(model.vertices.find((vertex) => vertex.id === id)?.styles ?? styles),
    ]);
  return {
    ...model,
    vertices: model.vertices.map((vertex) => {
      const { stroke, fill, color } = of(vertex);
      return {
        ...vertex,
        color: colour(stroke) ?? vertex.color,
        fill: colour(fill),
        ink: colour(color),
      };
    }),
    edges: model.edges.map((edge) => ({
      ...edge,
      color: colour(read(edge.style).stroke) ?? edge.color,
    })),
    subgraphs: (model.subgraphs ?? []).map((group) => ({
      ...group,
      color: colour(of(group).stroke),
    })),
  };
};
