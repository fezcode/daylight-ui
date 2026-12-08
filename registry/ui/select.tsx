import * as React from 'react';
import { Select as SelectPrimitive } from 'radix-ui';
import { CaretDownIcon, CaretUpIcon, CheckIcon } from '@phosphor-icons/react';

import { cn } from '@/lib/utils';

/*
 * A trigger that looks like an input, and a white menu that drops just below it.
 * The highlighted item takes the accent tint; the chosen one carries a check.
 * Arrow keys, Home, End, typeahead, Enter and Escape all work as expected.
 */
function Select(props: React.ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />;
}

function SelectGroup(props: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />;
}

function SelectValue(props: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />;
}

function SelectTrigger({
  className,
  size = 'md',
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  /** 44px by default, 36px when small. */
  size?: 'sm' | 'md';
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        'flex w-full cursor-pointer items-center justify-between gap-2 bg-panel text-left text-ink whitespace-nowrap',
        'shadow-[inset_0_0_0_1.5px_var(--line)] transition-[box-shadow,background-color] duration-200 ease-day',
        'hover:bg-paper data-[state=open]:shadow-[inset_0_0_0_1.5px_var(--accent)]',
        'data-[placeholder]:text-soft',
        'aria-invalid:shadow-[inset_0_0_0_1.5px_var(--danger)]',
        'disabled:cursor-not-allowed disabled:opacity-50',
        'data-[size=md]:h-11 data-[size=md]:rounded-control data-[size=md]:px-4 data-[size=md]:text-[15px]',
        'data-[size=sm]:h-9 data-[size=sm]:rounded-small data-[size=sm]:px-3 data-[size=sm]:text-sm',
        '*:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 *:data-[slot=select-value]:truncate',
        '[&_svg]:pointer-events-none [&_svg]:shrink-0',
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon data-slot="select-icon" className="flex text-soft">
        <CaretDownIcon weight="bold" className="size-4" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

function SelectScrollUpButton({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn('flex cursor-default items-center justify-center py-1.5 text-soft', className)}
      {...props}
    >
      <CaretUpIcon weight="bold" className="size-4" />
    </SelectPrimitive.ScrollUpButton>
  );
}

function SelectScrollDownButton({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn('flex cursor-default items-center justify-center py-1.5 text-soft', className)}
      {...props}
    >
      <CaretDownIcon weight="bold" className="size-4" />
    </SelectPrimitive.ScrollDownButton>
  );
}

function SelectContent({
  className,
  children,
  position = 'popper',
  sideOffset = 6,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        position={position}
        sideOffset={sideOffset}
        className={cn(
          'relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-x-hidden overflow-y-auto',
          'origin-(--radix-select-content-transform-origin) rounded-card bg-panel text-ink shadow-pop',
          'data-[state=open]:animate-day-in data-[state=closed]:animate-day-out',
          position === 'popper' && 'w-full min-w-(--radix-select-trigger-width)',
          className,
        )}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport
          data-slot="select-viewport"
          className={cn('p-1.5', position === 'popper' && 'w-full min-w-(--radix-select-trigger-width) scroll-my-1.5')}
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

function SelectLabel({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn('px-3 pt-2 pb-1 text-[13px] font-semibold text-soft', className)}
      {...props}
    />
  );
}

function SelectItem({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        'relative flex w-full cursor-pointer items-center gap-2 rounded-small py-2.5 pr-9 pl-3 text-[15px] select-none',
        'transition-colors duration-150 ease-day focus-visible:outline-offset-0',
        'data-[highlighted]:bg-accent-tint data-[highlighted]:text-accent-ink',
        'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4',
        className,
      )}
      {...props}
    >
      <span data-slot="select-item-indicator" className="absolute right-3 flex size-4 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <CheckIcon weight="bold" className="size-4" />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}

function SelectSeparator({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn('pointer-events-none -mx-1.5 my-1.5 h-px bg-line', className)}
      {...props}
    />
  );
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
