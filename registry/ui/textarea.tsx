import * as React from 'react';

import { cn } from '@/lib/utils';

/*
 * The multi-line sibling of Input: the same white field, inset line, accent
 * focus and danger state, with room to write and a vertical resize handle.
 */
function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'flex min-h-28 w-full min-w-0 resize-y rounded-control bg-panel px-4 py-3 text-[15px] leading-relaxed text-ink',
        'shadow-[inset_0_0_0_1.5px_var(--line)] placeholder:text-soft',
        'transition-[box-shadow,background-color] duration-200 ease-day',
        'focus-visible:shadow-[inset_0_0_0_1.5px_var(--accent)]',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        'aria-invalid:shadow-[inset_0_0_0_1.5px_var(--danger)]',
        'aria-invalid:focus-visible:shadow-[inset_0_0_0_1.5px_var(--danger)] aria-invalid:focus-visible:outline-danger',
        'disabled:cursor-not-allowed disabled:resize-none disabled:bg-sunken disabled:opacity-60',
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
