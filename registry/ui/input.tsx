import * as React from 'react';

import { cn } from '@/lib/utils';

/*
 * A white field with a fine inset line, 44px tall like the buttons. Focus draws
 * the line and a real outline in the accent (outlines survive forced colours,
 * shadows do not); aria-invalid turns both to danger. File inputs get a quiet
 * rounded button of their own.
 */
function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      data-slot="input"
      type={type}
      className={cn(
        'flex h-11 w-full min-w-0 rounded-control bg-panel px-4 text-[15px] text-ink',
        'shadow-[inset_0_0_0_1.5px_var(--line)] placeholder:text-soft',
        'transition-[box-shadow,background-color] duration-200 ease-day',
        'focus-visible:shadow-[inset_0_0_0_1.5px_var(--accent)]',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        'aria-invalid:shadow-[inset_0_0_0_1.5px_var(--danger)]',
        'aria-invalid:focus-visible:shadow-[inset_0_0_0_1.5px_var(--danger)] aria-invalid:focus-visible:outline-danger',
        'disabled:cursor-not-allowed disabled:bg-sunken disabled:opacity-60',
        'file:mr-3 file:h-8 file:cursor-pointer file:rounded-small file:border-0 file:bg-wash file:px-3',
        'file:font-sans file:text-sm file:font-semibold file:text-ink hover:file:bg-wash-strong',
        type === 'file' && 'cursor-pointer px-1.5 py-1.5 text-sm text-soft',
        className,
      )}
      {...props}
    />
  );
}

export { Input };
