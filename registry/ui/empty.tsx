import * as React from 'react';
import { Slot } from 'radix-ui';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

/*
 * What a page says when there is nothing to show yet: a soft picture, a short
 * display title, one line of copy and the action that fills it. The picture is
 * an icon on a tint circle (it follows data-accent, so set data-accent="terra"
 * on EmptyMedia for another app colour), or "shapes": a still, abstract
 * arrangement of circles and rounded squares in the app colours. The picture
 * is decorative and hidden from assistive technology; the title carries it.
 *
 *   <Empty>
 *     <EmptyHeader>
 *       <EmptyMedia variant="shapes" />
 *       <EmptyTitle>No drops yet</EmptyTitle>
 *       <EmptyDescription>Files you send show up here.</EmptyDescription>
 *     </EmptyHeader>
 *     <EmptyContent><Button>Upload a file</Button></EmptyContent>
 *   </Empty>
 */
function Empty({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="empty"
      className={cn(
        'flex min-w-0 flex-1 flex-col items-center justify-center gap-6 rounded-tile p-8 text-center text-balance sm:p-12',
        className,
      )}
      {...props}
    />
  );
}

function EmptyHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="empty-header"
      className={cn('flex max-w-sm flex-col items-center gap-2.5', className)}
      {...props}
    />
  );
}

const emptyMediaVariants = cva('mb-2 flex shrink-0 items-center justify-center', {
  variants: {
    variant: {
      icon: [
        'size-16 rounded-full bg-accent-tint text-accent-ink',
        '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-7',
      ],
      shapes: 'h-24 w-32',
    },
  },
  defaultVariants: { variant: 'icon' },
});

/* Abstract only: circles and rounded squares, one tone each. */
function EmptyShapes() {
  return (
    <svg viewBox="0 0 128 96" aria-hidden="true" focusable="false" className="size-full">
      <rect className="fill-terra-tint" x="10" y="30" width="46" height="46" rx="15" />
      <circle className="fill-sage-tint" cx="78" cy="38" r="26" />
      <rect className="fill-indigo" x="48" y="56" width="24" height="24" rx="8" opacity="0.85" />
      <circle className="fill-brass" cx="98" cy="70" r="12" />
      <circle className="fill-terra" cx="26" cy="18" r="6" />
      <circle className="fill-sage" cx="104" cy="16" r="4" />
    </svg>
  );
}

function EmptyMedia({
  className,
  variant,
  children,
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof emptyMediaVariants>) {
  const resolved = variant ?? 'icon';
  return (
    <div
      data-slot="empty-media"
      data-variant={resolved}
      aria-hidden="true"
      className={cn(emptyMediaVariants({ variant }), className)}
      {...props}
    >
      {resolved === 'shapes' ? (children ?? <EmptyShapes />) : children}
    </div>
  );
}

function EmptyTitle({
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
      data-slot="empty-title"
      className={cn('font-display text-[26px] leading-tight font-bold tracking-display', className)}
      {...props}
    />
  );
}

function EmptyDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot="empty-description"
      className={cn(
        'text-[15px] leading-relaxed text-soft text-pretty',
        '[&_a]:font-medium [&_a]:text-ink [&_a]:underline [&_a]:decoration-accent [&_a]:underline-offset-4',
        className,
      )}
      {...props}
    />
  );
}

function EmptyContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="empty-content"
      className={cn('flex w-full max-w-sm flex-col items-center justify-center gap-2.5 sm:flex-row', className)}
      {...props}
    />
  );
}

export { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, emptyMediaVariants };
