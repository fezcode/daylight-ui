import * as React from 'react';
import { Slot } from 'radix-ui';

import { cn } from '@/lib/utils';

/*
 * The mark: a small block that keeps quietly changing shape and colour, terra
 * rounded square to sage circle to brass leaf, over a 9 second loop. It is
 * decorative (aria-hidden) and holds still under prefers-reduced-motion.
 *
 * Logo: the mark plus the wordmark in the display face. Use asChild to make it
 * a link, and give the link an accessible name if the text alone is unclear.
 */
function Mark({
  size = 24,
  className,
  style,
  ...props
}: Omit<React.ComponentProps<'span'>, 'children'> & {
  /** Width and height in pixels. */
  size?: number;
}) {
  return (
    <span
      data-slot="mark"
      aria-hidden="true"
      style={{ '--mark-size': `${size}px`, ...style } as React.CSSProperties}
      className={cn('inline-block shrink-0', className)}
      {...props}
    />
  );
}

function Logo({
  asChild = false,
  markSize = 24,
  className,
  children,
  ...props
}: React.ComponentProps<'span'> & {
  /** Render the child element (e.g. a link) as the logo; the mark goes in front of its content. */
  asChild?: boolean;
  /** Size of the mark in pixels. */
  markSize?: number;
}) {
  const Comp = asChild ? Slot.Root : 'span';
  return (
    <Comp
      data-slot="logo"
      className={cn(
        'inline-flex items-center gap-2.5 font-display text-[20px] leading-none font-bold tracking-[-0.02em] text-ink no-underline',
        className,
      )}
      {...props}
    >
      <Mark size={markSize} />
      <Slot.Slottable>{children}</Slot.Slottable>
    </Comp>
  );
}

export { Logo, Mark };
