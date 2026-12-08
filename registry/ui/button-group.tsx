import * as React from 'react';
import { Slot } from 'radix-ui';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

/*
 * Joins related buttons into one piece: the inner corners go square and a 1px
 * hairline in the line colour sits between neighbours. Buttons stop lifting on
 * hover so the row stays flush. ButtonGroupSeparator splits a group into
 * clusters with a short line and a little air; ButtonGroupText is a quiet label
 * that joins like a button. Name the group with aria-label.
 */
const buttonGroupVariants = cva(
  [
    'isolate flex w-fit items-stretch gap-px',
    '*:relative *:focus-visible:z-10 *:hover:translate-y-0!',
    '[&>*:not(:first-child):not([data-slot=button-group-separator]):not([data-slot=button-group-separator]+*)]:before:pointer-events-none',
    '[&>*:not(:first-child):not([data-slot=button-group-separator]):not([data-slot=button-group-separator]+*)]:before:absolute',
    '[&>*:not(:first-child):not([data-slot=button-group-separator]):not([data-slot=button-group-separator]+*)]:before:bg-line',
  ],
  {
    variants: {
      orientation: {
        horizontal: [
          'flex-row',
          '*:not-first:rounded-l-none *:not-last:rounded-r-none',
          '[&>*:not(:first-child):not([data-slot=button-group-separator]):not([data-slot=button-group-separator]+*)]:before:inset-y-0',
          '[&>*:not(:first-child):not([data-slot=button-group-separator]):not([data-slot=button-group-separator]+*)]:before:-left-px',
          '[&>*:not(:first-child):not([data-slot=button-group-separator]):not([data-slot=button-group-separator]+*)]:before:w-px',
        ],
        vertical: [
          'flex-col',
          '*:not-first:rounded-t-none *:not-last:rounded-b-none',
          '[&>*:not(:first-child):not([data-slot=button-group-separator]):not([data-slot=button-group-separator]+*)]:before:inset-x-0',
          '[&>*:not(:first-child):not([data-slot=button-group-separator]):not([data-slot=button-group-separator]+*)]:before:-top-px',
          '[&>*:not(:first-child):not([data-slot=button-group-separator]):not([data-slot=button-group-separator]+*)]:before:h-px',
        ],
      },
    },
    defaultVariants: { orientation: 'horizontal' },
  },
);

function ButtonGroup({
  className,
  orientation = 'horizontal',
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof buttonGroupVariants>) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...props}
    />
  );
}

function ButtonGroupSeparator({
  className,
  orientation = 'vertical',
  ...props
}: React.ComponentProps<'div'> & {
  /** The direction of the line: vertical in a row of buttons, horizontal in a column. */
  orientation?: 'horizontal' | 'vertical';
}) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      data-slot="button-group-separator"
      data-orientation={orientation}
      className={cn(
        'shrink-0 self-stretch bg-line',
        orientation === 'vertical' ? 'mx-1 my-2 w-px' : 'mx-2 my-1 h-px',
        className,
      )}
      {...props}
    />
  );
}

function ButtonGroupText({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<'div'> & {
  /** Render the child element (e.g. a label) with these styles. */
  asChild?: boolean;
}) {
  const Comp = asChild ? Slot.Root : 'div';
  return (
    <Comp
      data-slot="button-group-text"
      className={cn(
        'flex items-center gap-2 rounded-control bg-wash px-4 text-sm font-medium whitespace-nowrap text-soft',
        '[&_svg]:pointer-events-none [&_svg:not([class*=size-])]:size-4',
        className,
      )}
      {...props}
    />
  );
}

export { ButtonGroup, ButtonGroupSeparator, ButtonGroupText, buttonGroupVariants };
