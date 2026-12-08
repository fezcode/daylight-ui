import * as React from 'react';
import { Slot } from 'radix-ui';
import { CaretLeftIcon, CaretRightIcon, DotsThreeIcon } from '@phosphor-icons/react';

import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';

/*
 * Page links in a row. Pages are quiet round squares that wash in on hover;
 * the current page is ink and carries aria-current="page". Previous and next
 * say where they go, and the ellipsis tells screen readers there are more
 * pages. Links render <a>; pass asChild to use your router's link instead.
 */
function Pagination({ className, ...props }: React.ComponentProps<'nav'>) {
  return (
    <nav
      data-slot="pagination"
      aria-label="Pagination"
      className={cn('mx-auto flex w-full justify-center', className)}
      {...props}
    />
  );
}

function PaginationContent({ className, ...props }: React.ComponentProps<'ul'>) {
  return <ul data-slot="pagination-content" className={cn('flex flex-row flex-wrap items-center justify-center gap-1', className)} {...props} />;
}

function PaginationItem(props: React.ComponentProps<'li'>) {
  return <li data-slot="pagination-item" {...props} />;
}

type PaginationLinkSize = 'sm' | 'md' | 'icon' | 'icon-sm';

function PaginationLink({
  className,
  isActive = false,
  disabled = false,
  size = 'icon',
  asChild = false,
  ...props
}: React.ComponentProps<'a'> & {
  /** The current page: ink, with aria-current="page". */
  isActive?: boolean;
  /** Dim the link and take it out of the tab order, e.g. "Previous" on page 1. */
  disabled?: boolean;
  size?: PaginationLinkSize;
  /** Render the child element (e.g. a router link) with pagination styles. */
  asChild?: boolean;
}) {
  const Comp = asChild ? Slot.Root : 'a';
  return (
    <Comp
      data-slot="pagination-link"
      data-active={isActive || undefined}
      aria-current={isActive ? 'page' : undefined}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : undefined}
      className={cn(
        buttonVariants({ variant: isActive ? 'ink' : 'quiet', size }),
        'no-underline tabular-nums hover:translate-y-0',
        !isActive && 'bg-transparent',
        disabled && 'pointer-events-none opacity-50',
        className,
      )}
      {...props}
    />
  );
}

type PaginationStepProps = Omit<React.ComponentProps<typeof PaginationLink>, 'asChild' | 'isActive'>;

function PaginationPrevious({ className, children, ...props }: PaginationStepProps) {
  return (
    <PaginationLink
      data-slot="pagination-previous"
      aria-label="Go to previous page"
      size="md"
      className={cn('gap-1.5 px-3.5', className)}
      {...props}
    >
      <CaretLeftIcon aria-hidden weight="bold" />
      <span className="hidden sm:inline">{children ?? 'Previous'}</span>
    </PaginationLink>
  );
}

function PaginationNext({ className, children, ...props }: PaginationStepProps) {
  return (
    <PaginationLink
      data-slot="pagination-next"
      aria-label="Go to next page"
      size="md"
      className={cn('gap-1.5 px-3.5', className)}
      {...props}
    >
      <span className="hidden sm:inline">{children ?? 'Next'}</span>
      <CaretRightIcon aria-hidden weight="bold" />
    </PaginationLink>
  );
}

function PaginationEllipsis({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="pagination-ellipsis"
      className={cn('flex size-11 items-center justify-center text-soft', className)}
      {...props}
    >
      <DotsThreeIcon aria-hidden weight="bold" className="size-5" />
      <span className="sr-only">More pages</span>
    </span>
  );
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
};
