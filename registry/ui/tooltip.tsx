import * as React from 'react';
import { Tooltip as TooltipPrimitive } from 'radix-ui';

import { cn } from '@/lib/utils';

/*
 * A short ink label for icon buttons and terse controls. It waits a moment on
 * hover, shows straight away on keyboard focus, and Escape puts it away.
 * Wrap a toolbar in TooltipProvider so neighbours share the delay; a lone
 * Tooltip brings its own provider.
 */
const InsideProvider = React.createContext(false);

function TooltipProvider({
  delayDuration = 300,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <InsideProvider.Provider value={true}>
      <TooltipPrimitive.Provider data-slot="tooltip-provider" delayDuration={delayDuration} {...props} />
    </InsideProvider.Provider>
  );
}

function Tooltip(props: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  const provided = React.useContext(InsideProvider);
  const root = <TooltipPrimitive.Root data-slot="tooltip" {...props} />;
  return provided ? root : <TooltipProvider>{root}</TooltipProvider>;
}

function TooltipTrigger(props: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

function TooltipContent({
  className,
  sideOffset = 6,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          'z-50 w-fit max-w-xs rounded-small bg-ink px-3 py-2 text-[13px] leading-snug text-balance text-on-ink',
          'origin-[var(--radix-tooltip-content-transform-origin)]',
          'animate-day-in data-[state=closed]:animate-day-out',
          className,
        )}
        {...props}
      />
    </TooltipPrimitive.Portal>
  );
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };
