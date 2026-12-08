import * as React from 'react';
import { Slot } from 'radix-ui';
import { CaretRightIcon, DotsThreeIcon } from '@phosphor-icons/react';

import { cn } from '@/lib/utils';

/*
 * Where you are, one step at a time: soft links to the pages above, a small
 * caret between them, and the current page in ink (aria-current="page").
 * BreadcrumbEllipsis stands in for steps hidden to save space; put it in a
 * menu trigger if they should stay reachable.
 */
function Breadcrumb(props: React.ComponentProps<'nav'>) {
  return <nav data-slot="breadcrumb" aria-label="Breadcrumb" {...props} />;
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<'ol'>) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn('flex flex-wrap items-center gap-1.5 text-[15px] break-words text-soft sm:gap-2', className)}
      {...props}
    />
  );
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<'li'>) {
  return <li data-slot="breadcrumb-item" className={cn('inline-flex items-center gap-1.5', className)} {...props} />;
}

function BreadcrumbLink({
  asChild = false,
  className,
  ...props
}: React.ComponentProps<'a'> & {
  /** Render the child element (e.g. a router link) with the link's styles. */
  asChild?: boolean;
}) {
  const Comp = asChild ? Slot.Root : 'a';
  return (
    <Comp
      data-slot="breadcrumb-link"
      className={cn(
        'rounded-small text-soft underline-offset-4 transition-colors duration-200 ease-day hover:text-ink hover:underline',
        className,
      )}
      {...props}
    />
  );
}

function BreadcrumbPage({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="breadcrumb-page"
      aria-current="page"
      className={cn('font-semibold text-ink', className)}
      {...props}
    />
  );
}

function BreadcrumbSeparator({ className, children, ...props }: React.ComponentProps<'li'>) {
  return (
    <li
      data-slot="breadcrumb-separator"
      aria-hidden="true"
      className={cn('inline-flex text-soft/70 [&>svg]:size-3.5', className)}
      {...props}
    >
      {children ?? <CaretRightIcon weight="bold" />}
    </li>
  );
}

function BreadcrumbEllipsis({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      className={cn('inline-flex size-7 items-center justify-center rounded-full text-soft', className)}
      {...props}
    >
      <DotsThreeIcon weight="bold" aria-hidden="true" className="size-4" />
      <span className="sr-only">More</span>
    </span>
  );
}

export {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
};
