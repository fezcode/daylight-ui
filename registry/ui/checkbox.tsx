import * as React from 'react';
import { Checkbox as CheckboxPrimitive } from 'radix-ui';
import { CheckIcon, MinusIcon } from '@phosphor-icons/react';

import { cn } from '@/lib/utils';

/*
 * A small rounded square that fills with the accent when checked, with a white
 * tick, or a white dash when it is indeterminate.
 */
function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        'peer inline-flex size-[22px] shrink-0 cursor-pointer items-center justify-center rounded-[7px]',
        'bg-panel text-on-ink shadow-[inset_0_0_0_1.5px_var(--soft)]',
        'transition-[background-color,box-shadow] duration-200 ease-day',
        'data-[state=unchecked]:hover:bg-sunken',
        'data-[state=checked]:bg-accent data-[state=checked]:shadow-none',
        'data-[state=indeterminate]:bg-accent data-[state=indeterminate]:shadow-none',
        'aria-invalid:shadow-[inset_0_0_0_1.5px_var(--danger)]',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="group flex items-center justify-center"
      >
        <CheckIcon aria-hidden weight="bold" className="size-3.5 group-data-[state=indeterminate]:hidden" />
        <MinusIcon aria-hidden weight="bold" className="hidden size-3.5 group-data-[state=indeterminate]:block" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
