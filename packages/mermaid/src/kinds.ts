import { journey, kanban, timeline } from './boards';
import { flow, type Diagram } from './diagram';
import { classes, er, mindmap, state } from './graphs';
import { sequence } from './sequence';

// by what Mermaid calls the diagram's type, matched from its start
const KINDS: [RegExp, (model: never) => Diagram][] = [
  [/^flowchart/, flow],
  [/^state/, state],
  [/^er(Diagram)?$/, er],
  [/^class/, classes],
  [/^mindmap/, mindmap],
  [/^sequence/, sequence],
  [/^journey/, journey],
  [/^timeline/, timeline],
  [/^kanban/, kanban],
];

/** How to draw a type of diagram, or nothing when there is no hand-drawn version of it. */
export const drawer = (type: string) => KINDS.find(([name]) => name.test(type))?.[1];
