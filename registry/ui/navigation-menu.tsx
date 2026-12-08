import * as React from 'react';
import { NavigationMenu as NavigationMenuPrimitive } from 'radix-ui';
import { CaretDownIcon } from '@phosphor-icons/react';

import { cn } from '@/lib/utils';

/*
 * The site header's navigation: a row of chip-style links and triggers. A
 * trigger opens a white panel under the row (hover, click or Enter), arrow keys
 * move between the items, Escape closes. The current page's link wears the
 * accent tint through aria-current.
 */
const chip = [
  'inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4',
  'font-sans text-[15px] leading-none font-medium text-ink no-underline select-none',
  'transition-colors duration-200 ease-day hover:bg-wash',
  'disabled:pointer-events-none disabled:opacity-50',
  'aria-[current=page]:bg-accent-tint aria-[current=page]:text-accent-ink',
];

/** The chip look of a top-level trigger, for links placed straight in the row. */
function navigationMenuTriggerStyle() {
  return cn(chip);
}

function NavigationMenu({
  className,
  children,
  viewport = true,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Root> & {
  /** Show panels in one shared viewport under the row. Turn off to place each panel yourself. */
  viewport?: boolean;
}) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      data-viewport={viewport}
      className={cn('group/navigation-menu relative flex max-w-max flex-1 items-center justify-center', className)}
      {...props}
    >
      {children}
      {viewport && <NavigationMenuViewport />}
    </NavigationMenuPrimitive.Root>
  );
}

function NavigationMenuList({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.List>) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn('flex flex-1 list-none items-center justify-center gap-1', className)}
      {...props}
    />
  );
}

function NavigationMenuItem({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Item>) {
  return (
    <NavigationMenuPrimitive.Item data-slot="navigation-menu-item" className={cn('relative', className)} {...props} />
  );
}

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(chip, 'group data-[state=open]:bg-wash', className)}
      {...props}
    >
      {children}
      <CaretDownIcon
        aria-hidden
        weight="bold"
        className="size-3.5 text-soft transition-transform duration-300 ease-day group-data-[state=open]:rotate-180"
      />
    </NavigationMenuPrimitive.Trigger>
  );
}

function NavigationMenuContent({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Content>) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        'top-0 left-0 w-full p-2 md:absolute md:w-auto',
        'data-[motion^=from-]:animate-day-fade-in data-[motion^=to-]:animate-day-fade-out',
        // Without the shared viewport, each panel is its own card.
        'group-data-[viewport=false]/navigation-menu:top-full group-data-[viewport=false]/navigation-menu:mt-2',
        'group-data-[viewport=false]/navigation-menu:rounded-card group-data-[viewport=false]/navigation-menu:bg-panel',
        'group-data-[viewport=false]/navigation-menu:shadow-pop',
        'group-data-[viewport=false]/navigation-menu:data-[state=open]:animate-day-in',
        'group-data-[viewport=false]/navigation-menu:data-[state=closed]:animate-day-out',
        className,
      )}
      {...props}
    />
  );
}

function NavigationMenuViewport({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Viewport>) {
  return (
    <div className="absolute top-full left-0 isolate z-50 flex justify-center">
      <NavigationMenuPrimitive.Viewport
        data-slot="navigation-menu-viewport"
        className={cn(
          'relative mt-2 h-[var(--radix-navigation-menu-viewport-height)] w-full origin-top overflow-hidden',
          'rounded-card bg-panel text-ink shadow-pop md:w-[var(--radix-navigation-menu-viewport-width)]',
          'transition-[width,height] duration-300 ease-day',
          'data-[state=open]:animate-day-in data-[state=closed]:animate-day-out',
          className,
        )}
        {...props}
      />
    </div>
  );
}

function NavigationMenuLink({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Link>) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        'flex flex-col gap-1 rounded-small p-3 text-[15px] leading-snug text-ink no-underline',
        'transition-colors duration-150 ease-day hover:bg-wash focus-visible:outline-offset-[-3px]',
        'aria-[current=page]:bg-accent-tint aria-[current=page]:text-accent-ink',
        className,
      )}
      {...props}
    />
  );
}

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
};
