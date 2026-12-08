import * as React from 'react';

import { cn } from '@/lib/utils';

/*
 * The small white preview window that sits on a tile and acts out what an app
 * does: three quiet dots, a few rows, and a little "when" pill on the right of
 * a row. If it is only an illustration, put aria-hidden on the Window.
 */
function Window({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="window"
      className={cn('rounded-card bg-panel text-[14.5px] text-ink shadow-float', className)}
      {...props}
    />
  );
}

function WindowDots({ className, ...props }: Omit<React.ComponentProps<'div'>, 'children'>) {
  return (
    <div
      data-slot="window-dots"
      aria-hidden="true"
      className={cn('flex gap-1.5 px-3.5 pt-3 pb-1', className)}
      {...props}
    >
      <span className="size-[9px] rounded-full bg-ink/16" />
      <span className="size-[9px] rounded-full bg-ink/16" />
      <span className="size-[9px] rounded-full bg-ink/16" />
    </div>
  );
}

function WindowRows({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="window-rows" className={cn('px-5 pt-1 pb-4', className)} {...props} />;
}

function WindowRow({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="window-row"
      className={cn('flex items-center gap-3 border-b border-ink/7 py-[11px] last:border-b-0', className)}
      {...props}
    />
  );
}

function WindowTag({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="window-tag"
      className={cn(
        'ml-auto shrink-0 whitespace-nowrap rounded-full bg-wash px-[9px] py-[3px] text-[12.5px] font-semibold',
        className,
      )}
      {...props}
    />
  );
}

export { Window, WindowDots, WindowRow, WindowRows, WindowTag };
