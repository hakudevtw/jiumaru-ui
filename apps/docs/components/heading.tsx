import { LinkIcon } from '@jiumaru-ui/icons';

/** A section title that links to itself, so the address can be copied. */
export function Heading({
  as: Tag = 'h2',
  id,
  children,
}: {
  as?: 'h2' | 'h3';
  id: string;
  children: React.ReactNode;
}) {
  return (
    <Tag id={id}>
      <a className="anchor" href={`#${id}`}>
        {children}
        <LinkIcon />
      </a>
    </Tag>
  );
}
