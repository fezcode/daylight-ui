import * as React from 'react';
import { Slot } from 'radix-ui';

import { cn } from '@/lib/utils';

/*
 * A white panel with 20px corners and a hairline edge. The header takes an
 * optional action in its top-right corner. As a link (asChild + interactive)
 * it lifts slowly on hover, like a Daylight tile.
 */
function Card({
  className,
  asChild = false,
  interactive = false,
  ...props
}: React.ComponentProps<'div'> & {
  /** Render the child element (e.g. a link) as the card. */
  asChild?: boolean;
  /** Lift gently on hover; use when the whole card is a link. */
  interactive?: boolean;
}) {
  const Comp = asChild ? Slot.Root : 'div';
  return (
    <Comp
      data-slot="card"
      className={cn(
        'flex flex-col gap-5 rounded-card bg-panel py-6 text-ink no-underline',
        'shadow-[inset_0_0_0_1px_var(--line)]',
        interactive && 'cursor-pointer transition-[transform,box-shadow] duration-500 ease-day hover:-translate-y-1 hover:shadow-float',
        className,
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        'grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6',
        'has-data-[slot=card-action]:grid-cols-[1fr_auto]',
        className,
      )}
      {...props}
    />
  );
}

function CardTitle({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<'h3'> & {
  /** Render your own heading level instead of the default h3. */
  asChild?: boolean;
}) {
  const Comp = asChild ? Slot.Root : 'h3';
  return (
    <Comp
      data-slot="card-title"
      className={cn('font-display text-[22px] leading-tight font-bold tracking-display', className)}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return <p data-slot="card-description" className={cn('text-[15px] text-soft', className)} {...props} />;
}

function CardAction({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-action"
      className={cn('col-start-2 row-span-2 row-start-1 self-start justify-self-end', className)}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="card-content" className={cn('px-6', className)} {...props} />;
}

function CardFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="card-footer" className={cn('flex items-center gap-3 px-6', className)} {...props} />;
}

export { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle };
