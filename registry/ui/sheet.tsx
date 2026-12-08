import * as React from 'react';
import { Dialog as DialogPrimitive } from 'radix-ui';
import { XIcon } from '@phosphor-icons/react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

/*
 * A white panel that slides in from the edge of the screen over a soft ink
 * veil, rounded only on the edge that faces the page. It is a dialog: focus is
 * trapped, Escape and the veil close it, and focus returns to what opened it.
 */
function Sheet(props: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="sheet" {...props} />;
}

function SheetTrigger(props: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

function SheetPortal(props: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot="sheet-portal" {...props} />;
}

function SheetClose(props: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="sheet-close" {...props} />;
}

function SheetOverlay({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="sheet-overlay"
      className={cn(
        'fixed inset-0 z-50 bg-ink/35 backdrop-blur-[2px]',
        'data-[state=open]:animate-day-fade-in data-[state=closed]:animate-day-fade-out',
        className,
      )}
      {...props}
    />
  );
}

/*
 * Right uses the theme's slide animations. Left and bottom glide on the
 * `translate` property instead: they start off-screen via @starting-style,
 * and on close they slide back out while a short fade keeps them mounted.
 */
const glide = [
  'transition-[translate] duration-[360ms] ease-day',
  'data-[state=closed]:duration-[160ms] data-[state=closed]:ease-in data-[state=closed]:animate-day-fade-out',
];

const sheetVariants = cva(
  'fixed z-50 flex flex-col gap-5 overflow-y-auto bg-panel p-7 text-ink shadow-float outline-none sm:p-8',
  {
    variants: {
      side: {
        right: [
          'inset-y-0 right-0 h-full w-[calc(100%-1.5rem)] max-w-md rounded-l-tile',
          'data-[state=open]:animate-day-slide-in data-[state=closed]:animate-day-slide-out',
        ],
        left: [
          'inset-y-0 left-0 h-full w-[calc(100%-1.5rem)] max-w-md rounded-r-tile',
          glide,
          'starting:-translate-x-full data-[state=closed]:-translate-x-full',
        ],
        bottom: [
          'inset-x-0 bottom-0 max-h-[85vh] rounded-t-tile',
          glide,
          'starting:translate-y-full data-[state=closed]:translate-y-full',
        ],
      },
    },
    defaultVariants: { side: 'right' },
  },
);

function SheetContent({
  className,
  children,
  side,
  showClose = true,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> &
  VariantProps<typeof sheetVariants> & {
    /** Show the round close button in the corner. */
    showClose?: boolean;
  }) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <DialogPrimitive.Content
        data-slot="sheet-content"
        data-side={side ?? 'right'}
        className={cn(sheetVariants({ side }), className)}
        {...props}
      >
        {children}
        {showClose && (
          <DialogPrimitive.Close
            data-slot="sheet-close"
            className={cn(
              'absolute top-5 right-5 inline-flex size-9 cursor-pointer items-center justify-center rounded-full',
              'bg-wash text-ink transition-colors hover:bg-wash-strong',
            )}
          >
            <XIcon weight="bold" className="size-4" />
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </SheetPortal>
  );
}

function SheetHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="sheet-header" className={cn('grid gap-2 pr-10', className)} {...props} />;
}

function SheetFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn('mt-auto flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end', className)}
      {...props}
    />
  );
}

function SheetTitle({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="sheet-title"
      className={cn('font-display text-[26px] leading-none font-bold tracking-display', className)}
      {...props}
    />
  );
}

function SheetDescription({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="sheet-description"
      className={cn('text-[15px] text-soft', className)}
      {...props}
    />
  );
}

export {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetOverlay,
  SheetPortal,
  SheetTitle,
  SheetTrigger,
  sheetVariants,
};
