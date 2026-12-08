import * as React from 'react';
import { AspectRatio as AspectRatioPrimitive } from 'radix-ui';

import { cn } from '@/lib/utils';

/*
 * Keeps its content at a fixed width-to-height ratio (16 / 9 for covers,
 * 1 for thumbnails) at any width. Rounded like a card and clipped by default,
 * so an image or colour field inside takes the corners; pass rounded={false}
 * for a plain box. Images inside should fill it: `size-full object-cover`.
 */
function AspectRatio({
  rounded = true,
  className,
  ...props
}: React.ComponentProps<typeof AspectRatioPrimitive.Root> & {
  /** Round the corners (20px) and clip the content to them. */
  rounded?: boolean;
}) {
  return (
    <AspectRatioPrimitive.Root
      data-slot="aspect-ratio"
      className={cn(rounded && 'overflow-hidden rounded-card', className)}
      {...props}
    />
  );
}

export { AspectRatio };
