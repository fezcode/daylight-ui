import * as React from 'react';
import { ToggleGroup as ToggleGroupPrimitive } from 'radix-ui';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

/*
 * A segmented control in the Daylight chip style. With type="single" it behaves
 * like a set of radios; with type="multiple" each item toggles on its own. The
 * pressed items take the accent tint. Arrow keys move between items, Enter and
 * Space press them.
 */
const toggleGroupVariants = cva('inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-[20px] p-1', {
  variants: {
    variant: {
      quiet: 'bg-wash',
      outline: 'bg-transparent shadow-[inset_0_0_0_1.5px_var(--line)]',
    },
  },
  defaultVariants: { variant: 'quiet' },
});

const toggleGroupItemVariants = cva(
  [
    'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full',
    'font-semibold whitespace-nowrap text-soft select-none',
    'transition-[background-color,color] duration-200 ease-day hover:text-ink',
    'data-[state=on]:bg-accent-tint data-[state=on]:text-accent-ink',
    'data-[state=on]:hover:bg-accent-tint data-[state=on]:hover:text-accent-ink',
    'disabled:pointer-events-none disabled:opacity-50',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4',
    '[-webkit-tap-highlight-color:transparent]',
  ],
  {
    variants: {
      variant: {
        quiet: 'hover:bg-wash-strong',
        outline: 'hover:bg-wash',
      },
      size: {
        sm: 'h-7 px-3 text-[13px]',
        md: 'h-9 px-4 text-sm',
      },
    },
    defaultVariants: { variant: 'quiet', size: 'md' },
  },
);

type ToggleGroupStyle = VariantProps<typeof toggleGroupItemVariants>;

const ToggleGroupContext = React.createContext<ToggleGroupStyle>({ variant: 'quiet', size: 'md' });

function ToggleGroup({
  className,
  variant = 'quiet',
  size = 'md',
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root> & ToggleGroupStyle) {
  const style = React.useMemo(() => ({ variant, size }), [variant, size]);
  return (
    <ToggleGroupPrimitive.Root
      data-slot="toggle-group"
      data-variant={variant ?? undefined}
      data-size={size ?? undefined}
      className={cn(toggleGroupVariants({ variant }), className)}
      {...props}
    >
      <ToggleGroupContext.Provider value={style}>{children}</ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  );
}

function ToggleGroupItem({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item> & ToggleGroupStyle) {
  const context = React.useContext(ToggleGroupContext);
  const itemVariant = variant ?? context.variant;
  const itemSize = size ?? context.size;
  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      data-variant={itemVariant ?? undefined}
      data-size={itemSize ?? undefined}
      className={cn(toggleGroupItemVariants({ variant: itemVariant, size: itemSize }), className)}
      {...props}
    />
  );
}

export { ToggleGroup, ToggleGroupItem, toggleGroupItemVariants, toggleGroupVariants };
