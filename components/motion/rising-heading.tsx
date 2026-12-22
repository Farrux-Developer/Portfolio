import { Children, cloneElement, isValidElement, type ReactNode } from 'react';

type RisingHeadingProps = {
  as?: 'h1' | 'h2';
  id?: string;
  className?: string;
  /** Text, with <em> around the part set in italics. */
  children: ReactNode;
};

/**
 * A heading that rises out of its own baseline, line by line. That takes a span
 * around every word, so screen readers get the whole sentence from the label.
 */
export function RisingHeading({ as: Tag = 'h2', children, ...props }: RisingHeadingProps) {
  return (
    <Tag data-reveal="lines" aria-label={textOf(children)} {...props}>
      <span aria-hidden="true">{splitWords(children)}</span>
    </Tag>
  );
}

/**
 * The outer span of a word clips, the inner one moves. Where lines really break
 * is only known in the browser, which then corrects `--line`. Until then every
 * <em> counts as the start of a new line.
 */
function splitWords(children: ReactNode, line = 0): ReactNode {
  return Children.map(children, (child) => {
    if (typeof child === 'string') {
      return child.split(/( +)/).map((part, index) =>
        part.trim() ? (
          <span key={index} className="word" style={{ '--line': line }}>
            <span>{part}</span>
          </span>
        ) : (
          part
        )
      );
    }
    if (isValidElement<{ children?: ReactNode }>(child)) {
      return cloneElement(child, undefined, splitWords(child.props.children, line + 1));
    }
    return child;
  });
}

function textOf(node: ReactNode): string {
  return Children.toArray(node)
    .map((child) =>
      isValidElement<{ children?: ReactNode }>(child)
        ? textOf(child.props.children)
        : String(child)
    )
    .join('');
}
