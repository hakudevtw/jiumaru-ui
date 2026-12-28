import { journey, kanban, timeline } from './boards';
import { flow, type Diagram } from './diagram';
import type { FlowModel } from './layout';
import { classes, er, mindmap, state } from './graphs';
import {
  architecture,
  block,
  c4,
  cynefin,
  data,
  eventModeling,
  gantt,
  git,
  ishikawa,
  railroad,
  requirement,
  treeView,
  useCase,
  wardley,
} from './more';
import { packet, pie, quadrant, radar, sankey, treemap, venn, xy } from './numbers';
import { sequence, zenuml } from './sequence';
import { styled, type StyledModel } from './styles';

// by what Mermaid calls the diagram's type, matched from its start
const KINDS: [RegExp, (model: never) => Diagram][] = [
  // agentflow and swimlanes carry a flowchart's own model
  [
    /^swimlane/,
    (model: FlowModel) => flow({ ...model, subgraphs: model.subgraphs ?? [], lanes: true }),
  ],
  [/^flowchart/, (model: StyledModel) => flow(styled(model))],
  [
    /^agentflow/,
    // its `kind` says what a step does, not how it is drawn
    (model: FlowModel) =>
      flow({
        ...model,
        vertices: model.vertices.map((vertex) => ({ ...vertex, kind: undefined })),
        subgraphs: model.subgraphs ?? [],
      }),
  ],
  [/^state/, state],
  [/^er(Diagram)?$/, er],
  [/^class/, classes],
  [/^mindmap/, mindmap],
  [/^sequence/, sequence],
  [/^zenuml/, zenuml],
  [/^journey/, journey],
  [/^timeline/, timeline],
  [/^kanban/, kanban],
  [/^pie/, pie],
  [/^xychart/, xy],
  [/^quadrant/, quadrant],
  [/^treemap/, treemap],
  [/^packet/, packet],
  [/^sankey/, sankey],
  [/^radar/, radar],
  [/^venn/, venn],
  [/^gantt/, gantt],
  [/^git/, git],
  [/^block/, block],
  [/^c4/, c4],
  [/^requirement/, requirement],
  [/^architecture/, architecture],
  [/^use[cC]ase/, useCase],
  [/^treeView/, treeView],
  [/^ishikawa/, ishikawa],
  [/^(json|yaml)/, data],
  [/^railroad/, railroad],
  [/^wardley/, wardley],
  [/^cynefin/, cynefin],
  [/^eventmodeling/, eventModeling],
];

/** How to draw a type of diagram, or nothing when there is no hand-drawn version of it. */
export const drawer = (type: string) => KINDS.find(([name]) => name.test(type))?.[1];
