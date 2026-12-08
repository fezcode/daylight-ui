import * as React from 'react';

import { cn } from '@/lib/utils';

/*
 * A small white key cap with a hairline edge and a one-pixel step underneath.
 * Inter, not monospace. KbdGroup holds the keys of one shortcut.
 */
function Kbd({ className, ...props }: React.ComponentProps<'kbd'>) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        'pointer-events-none inline-flex h-6 min-w-6 items-center justify-center gap-1 px-1.5 select-none',
        'rounded-[6px] bg-panel font-sans text-[12.5px] leading-none font-semibold text-ink',
        'shadow-[inset_0_0_0_1px_var(--line),0_1px_0_var(--line)]',
        '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-3.5',
        className,
      )}
      {...props}
    />
  );
}

function KbdGroup({ className, ...props }: React.ComponentProps<'kbd'>) {
  return <kbd data-slot="kbd-group" className={cn('inline-flex items-center gap-1', className)} {...props} />;
}

export { Kbd, KbdGroup };
