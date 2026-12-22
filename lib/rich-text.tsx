import type { ReactNode } from 'react';

/** Tags allowed in messages. <em> is the serif accent, styled in globals.css. */
export const richText = {
  em: (chunks: ReactNode) => <em>{chunks}</em>,
};
