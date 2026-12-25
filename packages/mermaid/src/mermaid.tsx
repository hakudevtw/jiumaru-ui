'use client';

import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/card.css';
import '@jiumaru-ui/core/separator.css';
import '@jiumaru-ui/core/arrow.css';
import '@jiumaru-ui/core/mermaid.css';
import { useEffect, useLayoutEffect, useRef, useState, type ComponentProps } from 'react';
import { place, words, type FlowModel, type Placed, type Size } from './layout';

export type MermaidProps = Omit<ComponentProps<'figure'>, 'children' | 'aria-label'> & {
  /** The diagram in Mermaid's syntax. Flowcharts only, for now. */
  code: string;
  /** Says what the diagram shows, to someone who cannot see it. */
  'aria-label': string;
};

// a small screen shrinks the diagram this far, then it scrolls sideways
const SMALLEST = 0.6;
// a diagram across that would have to shrink past this is laid out downwards instead
const TURN = 0.8;

/** Places the diagram for the width it has, and says how far to shrink it. */
const fit = (model: FlowModel, sizes: Record<string, Size>, room: number) => {
  let placed = place(model, sizes);
  const across = model.direction === 'LR' || model.direction === 'RL';
  if (across && placed.width * TURN > room) placed = place({ ...model, direction: 'TB' }, sizes);
  return { ...placed, zoom: Math.max(SMALLEST, Math.min(1, room / placed.width)) };
};

type Read = { model: FlowModel } | { error: string };

async function read(code: string): Promise<Read> {
  try {
    // loaded when a diagram is first drawn: it is large, and it needs a browser
    const { default: mermaid } = await import('mermaid');
    const { diagramType, parse } = await mermaid.prepare(code);
    if (!diagramType.startsWith('flowchart'))
      return { error: `Only flowcharts can be drawn so far, not "${diagramType}"` };
    return { model: (parse as unknown as { model: FlowModel }).model };
  } catch (error) {
    return { error: error instanceof Error ? error.message : String(error) };
  }
}

/** A Mermaid diagram with its boxes, lines and arrows drawn by hand. */
export function Mermaid({ code, className, ...props }: MermaidProps) {
  const [result, setResult] = useState<Read>();
  const [placed, setPlaced] = useState<Placed & { zoom: number }>();
  const canvas = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let stale = false;
    setPlaced(undefined);
    void read(code).then((next) => stale || setResult(next));
    return () => void (stale = true);
  }, [code]);

  const model = result && 'model' in result ? result.model : undefined;
  const groupIds = new Set(model?.subgraphs.map((group) => group.id));
  const vertices = model?.vertices.filter((vertex) => !groupIds.has(vertex.id)) ?? [];

  // the boxes are as big as their words, which only the page knows, and only once its font is in
  useLayoutEffect(() => {
    if (!model || !canvas.current) return;
    const figure = canvas.current.parentElement!;
    const elements = [...canvas.current.querySelectorAll<HTMLElement>('[data-node]')];
    const layout = () => {
      const sizes: Record<string, Size> = {};
      for (const element of elements)
        sizes[element.dataset.node!] = {
          width: element.offsetWidth,
          height: element.offsetHeight,
        };
      setPlaced(fit(model, sizes, figure.clientWidth));
    };
    const observer = new ResizeObserver(layout);
    [figure, ...elements].forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [model]);

  const name = (id: string) =>
    words(
      model?.vertices.find((vertex) => vertex.id === id)?.text ??
        model?.subgraphs.find((group) => group.id === id)?.title ??
        id,
    ).replace(/\n/g, ' ');

  // calm lines by default: a diagram has many boxes, and the rougher drawings crowd it
  return (
    <figure data-rough="1" className={className ? `sk-flow ${className}` : 'sk-flow'} {...props}>
      {result && 'error' in result && (
        <pre className="sk-flow__error" role="alert">
          {result.error}
        </pre>
      )}
      {model && (
        <>
          {model.title && <figcaption className="sk-flow__title">{model.title}</figcaption>}
          <div
            ref={canvas}
            className="sk-flow__canvas"
            aria-hidden="true"
            style={{
              width: placed?.width,
              height: placed?.height,
              visibility: placed ? undefined : 'hidden',
              zoom: placed?.zoom,
            }}
          >
            {placed?.groups.map((group, i) => (
              <div
                key={i}
                className="sk-flow__group sk-card"
                style={{
                  left: group.x,
                  top: group.y,
                  width: group.width,
                  height: group.height,
                }}
              >
                <span>{group.title}</span>
              </div>
            ))}
            {placed?.lines.map((line, i) => (
              <div
                key={i}
                className={`sk-sep sk-flow__line${line.stroke === 'dotted' ? ' sk-sep--dashed' : ''}`}
                data-stroke={line.stroke}
                style={{
                  // a little past each end, so corners cross and lines reach into the boxes
                  left: line.x - Math.cos(line.angle) * 3,
                  top: line.y - (line.stroke === 'thick' ? 6 : 4) - Math.sin(line.angle) * 3,
                  width: line.length + 6,
                  transform: `rotate(${line.angle}rad)`,
                }}
              />
            ))}
            {placed?.heads.map((head, i) => (
              <span
                key={i}
                className="sk-arrow sk-flow__head"
                style={{
                  left: head.x - 8 - Math.cos(head.angle) * 7,
                  top: head.y - 7 - Math.sin(head.angle) * 7,
                  // the drawing points down
                  transform: `rotate(${head.angle - Math.PI / 2}rad)`,
                }}
              >
                <i className="sk-arrow__body" />
                <i className="sk-arrow__shade" />
              </span>
            ))}
            {placed?.labels.map((label, i) => (
              <span key={i} className="sk-flow__label" style={{ left: label.x, top: label.y }}>
                {label.text}
              </span>
            ))}
            {vertices.map((vertex) => {
              const box = placed?.nodes[vertex.id];
              return (
                <div
                  key={vertex.id}
                  data-node={vertex.id}
                  data-shape={vertex.type}
                  className="sk-card sk-flow__node"
                  style={{ left: box?.x ?? 0, top: box?.y ?? 0 }}
                >
                  {words(vertex.text ?? vertex.id, vertex.labelType)}
                </div>
              );
            })}
          </div>
          <ul className="sk-flow__text">
            {model.edges.map((edge, i) => (
              <li key={i}>
                {`${name(edge.start)} → ${name(edge.end)}${edge.text ? ` (${words(edge.text)})` : ''}`}
              </li>
            ))}
          </ul>
        </>
      )}
    </figure>
  );
}
