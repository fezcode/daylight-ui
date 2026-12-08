import * as React from 'react';
import { Slider as SliderPrimitive } from 'radix-ui';

import { cn } from '@/lib/utils';

/*
 * A soft round track that fills with the accent, and a white thumb for each value.
 * Pass one value for a single slider or two (or more) for a range.
 *
 * The thumbs are what assistive tech announces, so labels go on them: with one
 * thumb, `aria-label` / `aria-labelledby` are forwarded to it; with several, name
 * each one with `thumbLabels` (Radix falls back to "Minimum" and "Maximum").
 */
function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  thumbLabels,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root> & {
  /** Accessible names for the thumbs, in order. */
  thumbLabels?: string[];
}) {
  const values = React.useMemo(
    () => (Array.isArray(value) ? value : Array.isArray(defaultValue) ? defaultValue : [min]),
    [value, defaultValue, min],
  );
  const single = values.length === 1;

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn(
        'relative flex w-full touch-none items-center select-none',
        'data-[disabled]:opacity-50',
        'data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col',
        className,
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className={cn(
          'relative grow overflow-hidden rounded-full bg-wash-strong',
          'data-[orientation=horizontal]:h-2 data-[orientation=horizontal]:w-full',
          'data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2',
        )}
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className="absolute rounded-full bg-accent data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
        />
      </SliderPrimitive.Track>
      {values.map((_, index) => (
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          key={index}
          aria-label={thumbLabels?.[index] ?? (single ? ariaLabel : undefined)}
          aria-labelledby={single && !thumbLabels?.[index] ? ariaLabelledby : undefined}
          className={cn(
            'block size-6 shrink-0 cursor-grab rounded-full bg-panel',
            'shadow-[0_2px_6px_rgba(22,19,15,0.2),0_0_0_1px_rgba(22,19,15,0.06)]',
            'transition-[transform,box-shadow] duration-200 ease-day hover:scale-105 active:cursor-grabbing',
            'data-[disabled]:pointer-events-none',
          )}
        />
      ))}
    </SliderPrimitive.Root>
  );
}

export { Slider };
