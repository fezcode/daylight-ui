import * as React from 'react';
import { Menubar as MenubarPrimitive } from 'radix-ui';
import { CaretRightIcon, CheckIcon, CircleIcon } from '@phosphor-icons/react';

import { cn } from '@/lib/utils';

/*
 * An app's menu bar: a white rounded row of quiet triggers. The open one takes
 * a soft wash and its menu drops like a dropdown menu. Once a menu is open,
 * the left and right arrows walk across to the neighbouring menus.
 */
const menuSurface = [
  'z-50 min-w-52 overflow-x-hidden overflow-y-auto rounded-card bg-panel p-1.5 text-ink shadow-pop outline-none',
  'data-[state=open]:animate-day-in data-[state=closed]:animate-day-out',
];

const menuRow = [
  'relative flex cursor-pointer items-center gap-2.5 rounded-small px-3 py-2 text-[15px] leading-snug select-none',
  'transition-colors duration-150 ease-day focus-visible:outline-offset-[-3px]',
  'data-[highlighted]:bg-wash',
  'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
  '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-[1.1em]',
];

function Menubar({ className, ...props }: React.ComponentProps<typeof MenubarPrimitive.Root>) {
  return (
    <MenubarPrimitive.Root
      data-slot="menubar"
      className={cn(
        'flex h-11 w-fit items-center gap-1 rounded-control bg-panel p-1 shadow-[inset_0_0_0_1.5px_var(--line)]',
        className,
      )}
      {...props}
    />
  );
}

function MenubarMenu(props: React.ComponentProps<typeof MenubarPrimitive.Menu>) {
  return <MenubarPrimitive.Menu data-slot="menubar-menu" {...props} />;
}

function MenubarGroup(props: React.ComponentProps<typeof MenubarPrimitive.Group>) {
  return <MenubarPrimitive.Group data-slot="menubar-group" {...props} />;
}

function MenubarPortal(props: React.ComponentProps<typeof MenubarPrimitive.Portal>) {
  return <MenubarPrimitive.Portal data-slot="menubar-portal" {...props} />;
}

function MenubarTrigger({ className, ...props }: React.ComponentProps<typeof MenubarPrimitive.Trigger>) {
  return (
    <MenubarPrimitive.Trigger
      data-slot="menubar-trigger"
      className={cn(
        'flex h-full cursor-pointer items-center rounded-small px-3 text-[15px] font-medium text-ink select-none',
        'transition-colors duration-150 ease-day hover:bg-wash',
        'data-[highlighted]:bg-wash data-[state=open]:bg-wash',
        'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        className,
      )}
      {...props}
    />
  );
}

function MenubarContent({
  className,
  align = 'start',
  alignOffset = -4,
  sideOffset = 8,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Content>) {
  return (
    <MenubarPrimitive.Portal>
      <MenubarPrimitive.Content
        data-slot="menubar-content"
        align={align}
        alignOffset={alignOffset}
        sideOffset={sideOffset}
        className={cn(
          menuSurface,
          'max-h-[var(--radix-menubar-content-available-height)]',
          'origin-[var(--radix-menubar-content-transform-origin)]',
          className,
        )}
        {...props}
      />
    </MenubarPrimitive.Portal>
  );
}

function MenubarItem({
  className,
  inset,
  variant = 'default',
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Item> & {
  /** Line the text up with checkbox and radio items. */
  inset?: boolean;
  /** `danger` for destructive actions such as delete. */
  variant?: 'default' | 'danger';
}) {
  return (
    <MenubarPrimitive.Item
      data-slot="menubar-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        menuRow,
        'data-[inset=true]:pl-9',
        'data-[variant=danger]:text-danger-ink data-[variant=danger]:data-[highlighted]:bg-danger-tint',
        className,
      )}
      {...props}
    />
  );
}

function MenubarCheckboxItem({
  className,
  children,
  checked,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.CheckboxItem>) {
  return (
    <MenubarPrimitive.CheckboxItem
      data-slot="menubar-checkbox-item"
      checked={checked}
      className={cn(menuRow, 'pl-9', className)}
      {...props}
    >
      <span className="pointer-events-none absolute left-3 flex size-4 items-center justify-center">
        <MenubarPrimitive.ItemIndicator>
          <CheckIcon weight="bold" className="size-4 text-accent" />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.CheckboxItem>
  );
}

function MenubarRadioGroup(props: React.ComponentProps<typeof MenubarPrimitive.RadioGroup>) {
  return <MenubarPrimitive.RadioGroup data-slot="menubar-radio-group" {...props} />;
}

function MenubarRadioItem({ className, children, ...props }: React.ComponentProps<typeof MenubarPrimitive.RadioItem>) {
  return (
    <MenubarPrimitive.RadioItem
      data-slot="menubar-radio-item"
      className={cn(menuRow, 'pl-9', className)}
      {...props}
    >
      <span className="pointer-events-none absolute left-3 flex size-4 items-center justify-center">
        <MenubarPrimitive.ItemIndicator>
          <CircleIcon weight="fill" className="size-2.5 text-accent" />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.RadioItem>
  );
}

function MenubarLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Label> & {
  /** Line the label up with checkbox and radio items. */
  inset?: boolean;
}) {
  return (
    <MenubarPrimitive.Label
      data-slot="menubar-label"
      data-inset={inset}
      className={cn('px-3 pt-2 pb-1 text-[13px] font-semibold text-soft data-[inset=true]:pl-9', className)}
      {...props}
    />
  );
}

function MenubarSeparator({ className, ...props }: React.ComponentProps<typeof MenubarPrimitive.Separator>) {
  return (
    <MenubarPrimitive.Separator
      data-slot="menubar-separator"
      className={cn('-mx-1.5 my-1.5 h-px bg-line', className)}
      {...props}
    />
  );
}

function MenubarShortcut({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span data-slot="menubar-shortcut" className={cn('ml-auto pl-4 text-[13px] text-soft', className)} {...props} />
  );
}

function MenubarSub(props: React.ComponentProps<typeof MenubarPrimitive.Sub>) {
  return <MenubarPrimitive.Sub data-slot="menubar-sub" {...props} />;
}

function MenubarSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.SubTrigger> & {
  /** Line the text up with checkbox and radio items. */
  inset?: boolean;
}) {
  return (
    <MenubarPrimitive.SubTrigger
      data-slot="menubar-sub-trigger"
      data-inset={inset}
      className={cn(menuRow, 'data-[inset=true]:pl-9 data-[state=open]:bg-wash', className)}
      {...props}
    >
      {children}
      <CaretRightIcon weight="bold" className="ml-auto size-3.5 text-soft" />
    </MenubarPrimitive.SubTrigger>
  );
}

function MenubarSubContent({
  className,
  sideOffset = 6,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.SubContent>) {
  return (
    <MenubarPrimitive.Portal>
      <MenubarPrimitive.SubContent
        data-slot="menubar-sub-content"
        sideOffset={sideOffset}
        className={cn(menuSurface, 'origin-[var(--radix-menubar-content-transform-origin)]', className)}
        {...props}
      />
    </MenubarPrimitive.Portal>
  );
}

export {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarPortal,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
};
