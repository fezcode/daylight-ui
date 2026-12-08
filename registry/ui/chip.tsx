import * as React from 'react';
import { Slot } from 'radix-ui';

import { cn } from '@/lib/utils';

/*
 * The navigation and action pill from the fezcode.studio top bar: a soft wash,
 * fully round, a little darker on hover. The current page (`aria-current`), a
 * pressed toggle (`aria-pressed="true"`) or `data-active` turns it the
 * subtree's accent tint.
 */
function Chip({
  className,
  asChild = false,
  type,
  ...props
}: React.ComponentProps<'button'> & {
  /** Render the child element (e.g. a link) with chip styles. */
  asChild?: boolean;
}) {
  const Comp = asChild ? Slot.Root : 'button';
  return (
    <Comp
      data-slot="chip"
      type={asChild ? undefined : (type ?? 'button')}
      className={cn(
        'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full',
        'bg-wash px-4 py-2.5 font-sans text-[15px] leading-none font-medium text-ink no-underline',
        'cursor-pointer select-none transition-colors duration-200 ease-day hover:bg-wash-strong',
        'disabled:pointer-events-none disabled:opacity-50',
        '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-[1.1em]',
        // Written out in full so Tailwind's scanner sees the classes.
        '[&:is([aria-current]:not([aria-current=false]),[aria-pressed=true],[data-active]:not([data-active=false]))]:bg-accent-tint',
        '[&:is([aria-current]:not([aria-current=false]),[aria-pressed=true],[data-active]:not([data-active=false]))]:text-accent-ink',
        className,
      )}
      {...props}
    />
  );
}

function ChipGroup({
  className,
  kind = 'group',
  ...props
}: React.ComponentProps<'div'> & {
  /** `nav` renders a <nav> landmark (give it an aria-label); `group` a div with role="group". */
  kind?: 'nav' | 'group';
}) {
  const classes = cn('flex flex-wrap items-center gap-2', className);
  if (kind === 'nav') return <nav data-slot="chip-group" className={classes} {...props} />;
  return <div data-slot="chip-group" role="group" className={classes} {...props} />;
}

export { Chip, ChipGroup };
