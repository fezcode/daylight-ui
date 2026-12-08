import * as React from 'react';
import { Slot } from 'radix-ui';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

/*
 * A row for settings and lists: media on the left, a title and a line of
 * detail, actions on the right. As a link or button (asChild) the whole row is
 * the target and takes a quiet wash on hover. ItemMedia variant="icon" puts the
 * icon on an accent-tint square; set data-accent on it for another app colour.
 *
 *   <ItemGroup>
 *     <Item>
 *       <ItemMedia variant="icon"><BellIcon /></ItemMedia>
 *       <ItemContent>
 *         <ItemTitle>Notifications</ItemTitle>
 *         <ItemDescription>Due dates and mentions.</ItemDescription>
 *       </ItemContent>
 *       <ItemActions><Switch /></ItemActions>
 *     </Item>
 *     <ItemSeparator />
 *   </ItemGroup>
 */
function ItemGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="item-group" className={cn('flex flex-col gap-1', className)} {...props} />;
}

function ItemSeparator({ className, ...props }: React.ComponentProps<typeof Separator>) {
  return <Separator data-slot="item-separator" orientation="horizontal" className={cn('my-1', className)} {...props} />;
}

const itemVariants = cva(
  [
    'group/item flex w-full flex-wrap items-center rounded-card text-left text-ink no-underline',
    'transition-colors duration-200 ease-day',
    '[a&]:cursor-pointer [a&]:hover:bg-wash [button&]:cursor-pointer [button&]:hover:bg-wash',
  ],
  {
    variants: {
      variant: {
        default: 'bg-transparent',
        outline: 'shadow-[inset_0_0_0_1.5px_var(--line)]',
        muted: 'bg-sunken [a&]:hover:bg-wash-strong [button&]:hover:bg-wash-strong',
      },
      size: {
        md: 'gap-x-4 gap-y-2.5 px-4 py-3.5',
        sm: 'gap-x-3 gap-y-2 rounded-control px-3 py-2.5',
      },
    },
    defaultVariants: { variant: 'default', size: 'md' },
  },
);

function Item({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'div'> &
  VariantProps<typeof itemVariants> & {
    /** Render the child element (a link or button) as the row. */
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : 'div';
  return (
    <Comp
      data-slot="item"
      data-variant={variant ?? 'default'}
      data-size={size ?? 'md'}
      className={cn(itemVariants({ variant, size }), className)}
      {...props}
    />
  );
}

const itemMediaVariants = cva(
  'flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-transparent [&_svg:not([class*=size-])]:size-5',
        icon: [
          'size-10 rounded-control bg-accent-tint text-accent-ink',
          '[&_svg:not([class*=size-])]:size-5',
          'group-data-[size=sm]/item:size-8 group-data-[size=sm]/item:rounded-small',
        ],
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

function ItemMedia({
  className,
  variant,
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof itemMediaVariants>) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant ?? 'default'}
      className={cn(itemMediaVariants({ variant }), className)}
      {...props}
    />
  );
}

function ItemContent({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="item-content" className={cn('flex min-w-0 flex-1 flex-col gap-1', className)} {...props} />;
}

function ItemTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="item-title"
      className={cn('flex w-fit items-center gap-2 text-[15px] leading-snug font-semibold', className)}
      {...props}
    />
  );
}

function ItemDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot="item-description"
      className={cn('line-clamp-2 text-sm leading-snug text-soft text-pretty', className)}
      {...props}
    />
  );
}

function ItemActions({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="item-actions" className={cn('flex shrink-0 items-center gap-2', className)} {...props} />;
}

export {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
  itemMediaVariants,
  itemVariants,
};
