import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

/*
 * A calm loading indicator: a ring with a gap that turns slowly in the current
 * text colour. It is a status message named "Loading" (or your label), so
 * assistive technology hears it once. Inside a control that already says what
 * is happening ("Saving"), pass decorative to hide it instead.
 */
const spinnerVariants = cva('inline-flex shrink-0 items-center justify-center text-current', {
  variants: {
    size: {
      sm: 'size-4',
      md: 'size-6',
      lg: 'size-10',
    },
  },
  defaultVariants: { size: 'md' },
});

function Spinner({
  className,
  size,
  label = 'Loading',
  decorative = false,
  ...props
}: Omit<React.ComponentProps<'span'>, 'children'> &
  VariantProps<typeof spinnerVariants> & {
    /** What is loading; read by assistive technology. */
    label?: string;
    /** Hide it from assistive technology, e.g. inside a button that says "Saving". */
    decorative?: boolean;
  }) {
  const labelId = React.useId();
  return (
    <span
      data-slot="spinner"
      data-size={size ?? 'md'}
      role={decorative ? undefined : 'status'}
      aria-labelledby={decorative ? undefined : labelId}
      aria-hidden={decorative || undefined}
      className={cn(spinnerVariants({ size }), className)}
      {...props}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        focusable="false"
        className="size-full animate-[spin_1.4s_linear_infinite]"
      >
        <path
          d="M12 2.75 A9.25 9.25 0 1 1 2.75 12"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      {!decorative && (
        <span id={labelId} className="sr-only">
          {label}
        </span>
      )}
    </span>
  );
}

export { Spinner, spinnerVariants };
