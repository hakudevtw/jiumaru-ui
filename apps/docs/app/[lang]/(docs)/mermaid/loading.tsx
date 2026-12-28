import { Spinner } from '@jiumaru-ui/react';

/** Shown while the page's diagrams are on their way */
export default function Loading() {
  return (
    <div className="doc">
      <article className="page">
        <Spinner />
      </article>
    </div>
  );
}
