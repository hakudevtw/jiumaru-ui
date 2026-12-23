import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/card.css';
import '@jiumaru-ui/core/selected.css';
import '@jiumaru-ui/core/table.css';
import type { ComponentProps } from 'react';
import { Scroller } from './scroll-area';
import { cx } from './cx';

export type TableProps = ComponentProps<'table'> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
};

/** Wide tables scroll inside the frame. */
export function Table({ rough, className, ...props }: TableProps) {
  return (
    <div className="sk-card sk-table-frame" data-rough={rough}>
      <Scroller className="sk-table-scroll" orientation="horizontal">
        <table {...props} className={cx('sk-table', className)} />
      </Scroller>
    </div>
  );
}

export function TableCaption({ className, ...props }: ComponentProps<'caption'>) {
  return <caption {...props} className={cx('sk-table__caption', className)} />;
}

export const TableHeader = (props: ComponentProps<'thead'>) => <thead {...props} />;
export const TableBody = (props: ComponentProps<'tbody'>) => <tbody {...props} />;
export const TableFooter = (props: ComponentProps<'tfoot'>) => <tfoot {...props} />;
export const TableRow = (props: ComponentProps<'tr'>) => <tr {...props} />;
export const TableHead = (props: ComponentProps<'th'>) => <th {...props} />;
export const TableCell = (props: ComponentProps<'td'>) => <td {...props} />;
