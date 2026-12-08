import * as React from 'react';
import { Progress as ProgressPrimitive } from 'radix-ui';

import { cn } from '@/lib/utils';

/*
 * A round track that fills with the accent, gliding smoothly between values.
 * Exposed as a progressbar with its value; give it a name with aria-label or
 * aria-labelledby. Without a value it breathes as indeterminate.
 */
function Progress({ className, value, max = 100, ...props }: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  const percent = value == null ? null : Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={value}
      max={max}
      className={cn('relative h-2.5 w-full overflow-hidden rounded-full bg-wash-strong', className)}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn(
          'size-full flex-1 rounded-full bg-accent transition-transform duration-500 ease-day',
          'data-[state=indeterminate]:animate-day-breathe data-[state=indeterminate]:opacity-60',
        )}
        style={percent == null ? undefined : { transform: `translateX(-${100 - percent}%)` }}
      />
    </ProgressPrimitive.Root>
  );
}

export { Progress };
