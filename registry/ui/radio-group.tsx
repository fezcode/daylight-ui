import * as React from 'react';
import { RadioGroup as RadioGroupPrimitive } from 'radix-ui';

import { cn } from '@/lib/utils';

/*
 * One choice from a short list. Round radios fill with the accent and show a
 * white dot when picked; arrow keys move the choice, Tab leaves the group.
 */
function RadioGroup({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return <RadioGroupPrimitive.Root data-slot="radio-group" className={cn('grid gap-3', className)} {...props} />;
}

function RadioGroupItem({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        'peer inline-flex size-[22px] shrink-0 cursor-pointer items-center justify-center rounded-full',
        'bg-panel shadow-[inset_0_0_0_1.5px_var(--soft)]',
        'transition-[background-color,box-shadow] duration-200 ease-day',
        'data-[state=unchecked]:hover:bg-sunken',
        'data-[state=checked]:bg-accent data-[state=checked]:shadow-none',
        'aria-invalid:shadow-[inset_0_0_0_1.5px_var(--danger)]',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="block size-2 rounded-full bg-on-ink"
      />
    </RadioGroupPrimitive.Item>
  );
}

export { RadioGroup, RadioGroupItem };
