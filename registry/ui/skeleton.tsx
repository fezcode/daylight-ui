import * as React from 'react';

import { cn } from '@/lib/utils';

/*
 * A quiet placeholder that breathes slowly while content loads. Hidden from
 * assistive technology: announce loading once with a status message instead.
 */
function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn('animate-day-breathe rounded-small bg-sunken', className)}
      {...props}
    />
  );
}

export { Skeleton };
