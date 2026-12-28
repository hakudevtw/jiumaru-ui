'use client';

import { Card } from '@jiumaru-ui/react/card';
import { Checkbox } from '@jiumaru-ui/react/checkbox';
import { Separator } from '@jiumaru-ui/react/separator';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@jiumaru-ui/react/table';
import ReactMarkdown, { type Components, type Options } from 'react-markdown';
import remarkGfm from 'remark-gfm';

/** The element's own props: `node` is the parser's, which the elements have no use for. */
const own = <Props extends object>(props: Props) => ({ ...props, node: undefined });

const components: Components = {
  blockquote: (props) => (
    <Card>
      <blockquote {...own(props)} style={{ margin: 0 }} />
    </Card>
  ),
  pre: (props) => (
    <Card>
      <pre {...own(props)} style={{ margin: 0, overflowX: 'auto' }} />
    </Card>
  ),
  hr: () => <Separator />,
  input: ({ checked }) => <Checkbox checked={!!checked} disabled aria-label="task" />,
  table: (props) => <Table {...own(props)} />,
  thead: (props) => <TableHeader {...own(props)} />,
  tbody: (props) => <TableBody {...own(props)} />,
  tr: (props) => <TableRow {...own(props)} />,
  th: (props) => <TableHead {...own(props)} />,
  td: (props) => <TableCell {...own(props)} />,
};

export type MarkdownProps = Omit<Options, 'remarkPlugins' | 'components'>;

/** Draft. Markdown, tables and task lists included, with its parts drawn by hand. Raw HTML in the
 * text is not rendered. */
export function Markdown(props: MarkdownProps) {
  return <ReactMarkdown {...props} remarkPlugins={[remarkGfm]} components={components} />;
}
