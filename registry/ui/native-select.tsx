import * as React from 'react';
import { CaretDownIcon } from '@phosphor-icons/react';

import { cn } from '@/lib/utils';

/*
 * The browser's own <select>, dressed like Input: a white field with a fine
 * inset line, an accent focus and a soft caret. Reach for it in plain forms,
 * on phones (it opens the system picker) and anywhere a real form value
 * matters more than a custom menu. className sizes the wrapper (it is full
 * width by default); the select fills it.
 */
function NativeSelect({
  className,
  size = 'md',
  multiple,
  ...props
}: Omit<React.ComponentProps<'select'>, 'size'> & {
  /** 44px by default, 36px when small. */
  size?: 'sm' | 'md';
}) {
  return (
    <div
      data-slot="native-select-wrapper"
      className={cn('relative w-full min-w-0 has-[select:disabled]:opacity-60', className)}
    >
      <select
        data-slot="native-select"
        data-size={multiple ? undefined : size}
        data-multiple={multiple || undefined}
        multiple={multiple}
        className={cn(
          'w-full min-w-0 cursor-pointer appearance-none bg-panel text-ink',
          'shadow-[inset_0_0_0_1.5px_var(--line)] transition-[box-shadow,background-color] duration-200 ease-day hover:bg-paper',
          'focus-visible:shadow-[inset_0_0_0_1.5px_var(--accent)]',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
          'aria-invalid:shadow-[inset_0_0_0_1.5px_var(--danger)]',
          'aria-invalid:focus-visible:shadow-[inset_0_0_0_1.5px_var(--danger)] aria-invalid:focus-visible:outline-danger',
          'disabled:cursor-not-allowed disabled:bg-sunken',
          'data-[size=md]:h-11 data-[size=md]:rounded-control data-[size=md]:pr-11 data-[size=md]:pl-4 data-[size=md]:text-[15px]',
          'data-[size=sm]:h-9 data-[size=sm]:rounded-small data-[size=sm]:pr-9 data-[size=sm]:pl-3 data-[size=sm]:text-sm',
          'data-multiple:rounded-control data-multiple:px-4 data-multiple:py-2 data-multiple:text-[15px]',
          '[&_optgroup]:font-semibold [&_option]:font-normal',
        )}
        {...props}
      />
      {!multiple && (
        <CaretDownIcon
          aria-hidden
          weight="bold"
          data-slot="native-select-icon"
          className={cn(
            'pointer-events-none absolute top-1/2 size-4 -translate-y-1/2 text-soft',
            size === 'sm' ? 'right-3' : 'right-4',
          )}
        />
      )}
    </div>
  );
}

function NativeSelectOption(props: React.ComponentProps<'option'>) {
  return <option data-slot="native-select-option" {...props} />;
}

function NativeSelectOptGroup(props: React.ComponentProps<'optgroup'>) {
  return <optgroup data-slot="native-select-optgroup" {...props} />;
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption };
