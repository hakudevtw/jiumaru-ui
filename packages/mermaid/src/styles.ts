/** The colours a diagram's `classDef`, `class`, `style` and `linkStyle` ask for. */
import type { FlowModel } from './layout';

export type Styled = { styles?: string[]; classes?: string[] };
export type ClassDef = { id: string; styles: string[] };
type Paint = { color?: string; fill?: string; ink?: string };

type StyledFlow = Omit<FlowModel, 'vertices' | 'edges' | 'subgraphs'> & {
  vertices: (FlowModel['vertices'][number] & Styled)[];
  edges: (FlowModel['edges'][number] & { style?: string[] })[];
  subgraphs?: (FlowModel['subgraphs'][number] & Styled)[];
  classes?: ClassDef[];
};
export type StyledModel = StyledFlow;

const read = (styles: string[] = []) =>
  Object.fromEntries(
    styles.flatMap((style) => {
      const at = style.indexOf(':');
      return at < 0 ? [] : [[style.slice(0, at).trim(), style.slice(at + 1).trim()]];
    }),
  );

// only a colour: a diagram may come from anyone, and `url(…)` in a fill would have the page fetch it
const colour = (value?: string) => (value && CSS.supports('color', value) ? value : undefined);

// ready to use without a `classDef`, in the theme's own colours: `A:::success`
const READY: Record<string, string> = {
  success: 'success',
  warning: 'warning',
  error: 'bad',
  info: 'info',
};

/** What colour something is, from the classes it was given and then its own style. */
export const painter = (defs: ClassDef[] = []) => {
  const named = new Map(defs.map((one) => [one.id, one.styles]));
  return ({ styles = [], classes = [] }: Styled): Paint => {
    const ready = classes.find((name) => READY[name] && !named.has(name));
    const { stroke, fill, color } = read([
      ...(named.get('default') ?? []),
      ...classes.flatMap((name) => named.get(name) ?? []),
      ...styles,
    ]);
    const theme = ready && `var(--sk-${READY[ready]})`;
    const filled = colour(fill);
    return {
      color: colour(stroke) ?? theme,
      fill: filled ?? (theme && `color-mix(in oklab, ${theme} 18%, var(--sk-bg))`),
      // black or white, whichever can be read on the fill
      ink:
        colour(color) ??
        (filled && `oklch(from ${filled} clamp(0.18, (0.62 - l) * 999, 0.97) 0 0)`),
    };
  };
};

export const styled = (model: StyledModel): FlowModel => {
  const paint = painter(model.classes);
  return {
    ...model,
    vertices: model.vertices.map((vertex) => {
      const { color, fill, ink } = paint(vertex);
      return { ...vertex, color: color ?? vertex.color, fill, ink };
    }),
    edges: model.edges.map((edge) => ({
      ...edge,
      color: colour(read(edge.style).stroke) ?? edge.color,
    })),
    subgraphs: (model.subgraphs ?? []).map((group) => {
      // a subgraph's `style` comes on a box of the same name
      const own = model.vertices.find((vertex) => vertex.id === group.id)?.styles;
      const { color, fill } = paint({ ...group, styles: own ?? group.styles });
      return { ...group, color, fill };
    }),
  };
};
