import type { ReactNode } from 'react';
import { place, words, type Emphasis, type FlowModel, type Placed, type Size } from './layout';

/** What every kind of diagram turns into: things to measure, and where they go once measured. */
export type Diagram = {
  title?: string;
  /** Drawn by this rather than from nodes and lines. */
  chart?: ReactNode;
  nodes: FlowModel['vertices'];
  place: (sizes: Record<string, Size>, room: number, emphasis?: Emphasis) => Placed;
  /** The diagram in words, for someone who cannot see it. */
  text: string[];
};

// a diagram across that would have to shrink past this is laid out downwards instead
export const TURN = 0.8;

export const flow = (model: FlowModel, turns = true): Diagram => {
  const groups = new Set(model.subgraphs.map((group) => group.id));
  const name = (id: string) =>
    words(
      model.vertices.find((vertex) => vertex.id === id)?.text ??
        model.subgraphs.find((group) => group.id === id)?.title ??
        id,
    ).replace(/\n/g, ' ');
  return {
    title: model.title,
    nodes: model.vertices.filter((vertex) => !groups.has(vertex.id)),
    place: (sizes, room, emphasis) => {
      const placed = place(model, sizes, emphasis);
      const across = model.direction === 'LR' || model.direction === 'RL';
      return turns && across && placed.width * TURN > room
        ? place({ ...model, direction: 'TB' }, sizes, emphasis)
        : placed;
    },
    text: model.edges.map(
      (edge) =>
        `${name(edge.start)} → ${name(edge.end)}${edge.alt || edge.text ? ` (${words(edge.alt || edge.text)})` : ''}`,
    ),
  };
};
