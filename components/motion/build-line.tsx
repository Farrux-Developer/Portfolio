import type { ReactNode } from 'react';

/**
 * The drawing on top of a finished screen, and the line between them. Both
 * follow `--built` on the nearest .build-stage, moved by transforms alone.
 */
export function BuildLine({
  drawing,
  children,
}: {
  drawing: ReactNode;
  /** Anything that travels with the line, such as its handle. */
  children?: ReactNode;
}) {
  return (
    <>
      <div aria-hidden="true" className="build-cover">
        <div>{drawing}</div>
      </div>
      <div aria-hidden="true" className="build-line">
        {children}
      </div>
    </>
  );
}
