'use client';

import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/card.css';
import '@jiumaru-ui/core/separator.css';
import '@jiumaru-ui/core/chart.css';
import '@jiumaru-ui/core/mermaid.css';
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type CSSProperties,
} from 'react';
import type { Diagram } from './diagram';
import { drawer } from './kinds';
import {
  shapeSize,
  diamondScale,
  PAST,
  isDiamond,
  shapeOf,
  frameOf,
  words,
  type Emphasis,
  type FlowModel,
  type Placed,
  type Size,
} from './layout';
import { Scroller } from '@jiumaru-ui/react/scroll-area';

export type MermaidProps = Omit<ComponentProps<'figure'>, 'children' | 'aria-label'> & {
  /** The diagram in Mermaid's syntax. See the docs for which kinds are drawn. */
  code: string;
  /** Says what the diagram shows, to someone who cannot see it. */
  'aria-label': string;
  /**
   * How a `==>` line stands out: drawn as two lines, or in the colour of `--sk-flow-emphasis`.
   * @default 'double'
   */
  emphasis?: Emphasis;
};

// a small screen shrinks the diagram this far, then it scrolls sideways
const SMALLEST = 0.6;

type Read = { diagram: Diagram } | { error: string };

async function read(code: string): Promise<Read> {
  try {
    // loaded when a diagram is first drawn: it is large, and it needs a browser
    const { default: mermaid } = await import('mermaid');
    const { diagramType, parse } = await mermaid.prepare(code);
    const draw = drawer(diagramType);
    if (!draw) return { error: `There is no hand-drawn "${diagramType}" diagram yet` };
    return { diagram: draw((parse as unknown as { model: never }).model) };
  } catch (error) {
    return { error: error instanceof Error ? error.message : String(error) };
  }
}

/** Loads and reads a diagram before it is on screen, e.g. when the button that shows it is hovered. */
export const preloadMermaid = (code: string) => void read(code);

function Node({ node, style }: { node: FlowModel['vertices'][number]; style: CSSProperties }) {
  const { id, kind, rows, type, labelType, mark, who = [0] } = node;
  const text = words(node.text ?? id, labelType);
  const shared = { 'data-node': id, 'data-shape': type, style };
  if (kind === 'start' || kind === 'end')
    return (
      <div {...shared} className={`sk-flow__dot sk-flow__dot--${kind}`}>
        {/* an end or a merge is two hollow rings, so that it cannot be taken for a dot */}
        {kind === 'end' ? (
          <i className="sk-flow__ring" />
        ) : (
          <span
            className={mark === 'hollow' ? 'sk-point' : 'sk-point sk-flow__fill'}
            data-shape={mark === 'square' ? 'square' : undefined}
          />
        )}
      </div>
    );
  if (kind === 'actor')
    return (
      <div {...shared} className="sk-flow__actor">
        <span>
          {who.map((one, i) => (
            <i key={i} data-who={one} />
          ))}
        </span>
        {text}
      </div>
    );
  // a line across, where a state splits in several or they come together again
  if (kind === 'bar') return <div {...shared} className="sk-flow__bar" />;
  if (kind === 'bare')
    return (
      <div
        {...shared}
        className={node.heading ? 'sk-flow__bare sk-flow__bare--heading' : 'sk-flow__bare'}
      >
        {text}
      </div>
    );
  const shape = shapeOf(node);
  if (shape)
    return (
      <div {...shared} className={`sk-flow__shape sk-flow__${shape}`}>
        <span>{text}</span>
        {/* one piece of the drawing per tip */}
        {shape === 'diamond' && [0, 1, 2, 3].map((tip) => <i key={tip} />)}
        {(type === 'doublecircle' || type === 'dbl-circ') && <i />}
      </div>
    );
  const look = kind ?? frameOf(node);
  return (
    <div {...shared} className={`sk-card sk-flow__node${look ? ` sk-flow__node--${look}` : ''}`}>
      {text}
      {rows && rows.length > 0 && (
        <>
          <span className="sk-sep" />
          <span className="sk-flow__rows">{rows.join('\n')}</span>
        </>
      )}
    </div>
  );
}

/** A Mermaid diagram with its boxes, lines and arrows drawn by hand. */
export function Mermaid({ code, emphasis = 'double', className, ...props }: MermaidProps) {
  const [result, setResult] = useState<Read>();
  const [placed, setPlaced] = useState<Placed & { zoom: number }>();
  const canvas = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let stale = false;
    void read(code).then((next) => {
      if (stale) return;
      setPlaced(undefined);
      setResult(next);
    });
    return () => void (stale = true);
  }, [code]);

  const diagram = result && 'diagram' in result ? result.diagram : undefined;

  // the boxes are as big as their words, which only the page knows, and only once its font is in
  useLayoutEffect(() => {
    if (!diagram || !canvas.current) return;
    const figure = canvas.current.closest('figure')!;
    const elements = [...canvas.current.querySelectorAll<HTMLElement>('[data-node]')];
    // a shape takes its size from its words
    const inner = (element: HTMLElement) =>
      element.querySelector<HTMLElement>('.sk-flow__shape > span');
    let measured: { room: number; sizes: Record<string, Size> } | undefined;
    const layout = () => {
      const sizes: Record<string, Size> = {};
      for (const element of elements) {
        const text = inner(element);
        const { offsetWidth: width, offsetHeight: height } = text ?? element;
        const type = element.dataset.shape;
        sizes[element.dataset.node!] = text
          ? shapeSize(shapeOf({ type })!, { width, height }, type)
          : { width, height };
      }
      const room = figure.clientWidth;
      // a box measured inside a shrunk drawing can come out a pixel off each time it is drawn again,
      // and laying out for that pixel would never come to rest
      const same =
        measured?.room === room &&
        Object.entries(sizes).every(([id, { width, height }]) => {
          const before = measured!.sizes[id];
          return (
            before && Math.abs(before.width - width) < 2 && Math.abs(before.height - height) < 2
          );
        });
      if (same) return;
      measured = { room, sizes };
      const next = diagram.place(sizes, room, emphasis);
      const zoom = Math.max(SMALLEST, Math.min(1, figure.clientWidth / next.width));
      setPlaced({ ...next, zoom });
    };
    const observer = new ResizeObserver(layout);
    [figure, ...elements.map((element) => inner(element) ?? element)].forEach((element) =>
      observer.observe(element),
    );
    return () => observer.disconnect();
  }, [diagram, emphasis]);

  // always the calm lines, whatever the page's roughness: a diagram has many boxes
  return (
    <figure
      aria-busy={!result || (diagram && !placed) || undefined}
      className={className ? `sk-flow ${className}` : 'sk-flow'}
      {...props}
      data-rough="1"
    >
      {result && 'error' in result && (
        <pre className="sk-flow__error" role="alert">
          {result.error}
        </pre>
      )}
      {diagram && (
        <>
          {diagram.title && <figcaption className="sk-flow__title">{diagram.title}</figcaption>}
          {diagram.chart}
          {/* what is too wide for the page is slid along, with her scroll bar under it */}
          <Scroller orientation="horizontal" className="sk-scroll__viewport">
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
                  className={group.circle ? 'sk-flow__circle' : 'sk-flow__group sk-card'}
                  style={{
                    left: group.x,
                    top: group.y,
                    width: group.width,
                    height: group.height,
                    ...({
                      '--sk-ink': group.color,
                      '--sk-flow-fill': group.paper,
                    } as CSSProperties),
                  }}
                >
                  {!group.circle && <span>{group.title}</span>}
                </div>
              ))}
              {placed?.fills
                ?.filter((fill) => !fill.over)
                .map(({ x, y, width, height, color }, i) => (
                  <div
                    key={i}
                    className="sk-flow__behind"
                    style={{ left: x, top: y, width, height, background: color }}
                  />
                ))}
              {placed?.lines.map((line, i) => {
                // a little past each end, so that lines reach into the boxes and corners close
                const [before, after] = line.joint ?? [PAST, PAST];
                return (
                  <div
                    key={i}
                    className={`sk-sep sk-flow__line${line.stroke === 'dotted' ? ' sk-sep--dashed' : ''}${line.joint && line.stroke !== 'dotted' ? ' sk-flow__line--level' : ''}`}
                    data-stroke={line.stroke}
                    style={
                      {
                        '--sk-ink': line.color,
                        left: line.x - Math.cos(line.angle) * before,
                        top: line.y - 4 - Math.sin(line.angle) * before,
                        width: line.length + before + after,
                        '--sk-flow-run': `${line.length + before + after}px`,
                        transform: `rotate(${line.angle}rad)`,
                      } as CSSProperties
                    }
                  />
                );
              })}
              {placed?.fills
                ?.filter((fill) => fill.over)
                .map(({ x, y, width, height, color }, i) => (
                  <div
                    key={i}
                    className="sk-flow__behind"
                    style={{ left: x, top: y, width, height, background: color }}
                  />
                ))}
              {placed?.corners?.map((corner, i) => (
                <i
                  key={i}
                  className="sk-flow__corner"
                  style={
                    {
                      '--sk-ink': corner.color,
                      left: corner.x - 3.3,
                      top: corner.y - 3.3,
                      transform: `rotate(${corner.angle}deg)`,
                    } as CSSProperties
                  }
                />
              ))}
              {placed?.heads.map((head, i) => (
                <i
                  key={i}
                  className={`sk-flow__head${head.kind && head.kind !== 'arrow' ? ` sk-flow__head--${head.kind}` : ''}`}
                  // its tip on the end of the line, and turned about that tip
                  style={
                    {
                      '--sk-ink': head.color,
                      left: head.x - 16,
                      top: head.y - 12,
                      transform: `rotate(${head.angle}rad)`,
                    } as CSSProperties
                  }
                />
              ))}
              {placed?.labels.map((label, i) => (
                <span
                  key={i}
                  className="sk-flow__label"
                  data-clear={label.clear || undefined}
                  style={{ left: label.x, top: label.y }}
                >
                  {label.text}
                </span>
              ))}
              {diagram.nodes.map((node) => {
                const box = placed?.nodes[node.id];
                return (
                  <Node
                    key={node.id}
                    node={node}
                    style={{
                      left: box?.x ?? 0,
                      top: box?.y ?? 0,
                      ...(box?.stretch && { width: box.width, maxWidth: box.width }),
                      ...(box?.fill && {
                        height: box.height,
                        minHeight: 0,
                        minWidth: 0,
                        padding: 0,
                      }),
                      ...(box && shapeOf(node) && { width: box.width, height: box.height }),
                      ...(box && isDiamond(node) && { '--sk-flow-scale': diamondScale(box.width) }),
                      // how much larger than drawn the cylinder is
                      ...(box && shapeOf(node) === 'can' && { '--sk-flow-scale': box.width / 98 }),
                      // the frame or the mark takes the colour; words in a frame stay in the ink
                      ...(box?.color && {
                        '--sk-ink': box.color,
                        color: node.kind === 'bare' ? box.color : 'inherit',
                      }),
                      ...(node.fill && { '--sk-flow-fill': node.fill }),
                      ...(node.ink && { color: node.ink }),
                    }}
                  />
                );
              })}
            </div>
            <ul className="sk-flow__text">
              {diagram.text.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </Scroller>
        </>
      )}
    </figure>
  );
}
