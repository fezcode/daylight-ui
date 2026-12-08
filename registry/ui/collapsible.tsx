import * as React from 'react';
import { Collapsible as CollapsiblePrimitive } from 'radix-ui';

import { cn } from '@/lib/utils';

/*
 * One section that opens and closes under its trigger. The trigger is
 * unstyled (use asChild with a Button or your own row); the content grows open
 * on a grid-rows transition, so it needs no measured height, and fades shut.
 */
function Collapsible(props: React.ComponentProps<typeof CollapsiblePrimitive.Root>) {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />;
}

function CollapsibleTrigger(props: React.ComponentProps<typeof CollapsiblePrimitive.Trigger>) {
  return <CollapsiblePrimitive.Trigger data-slot="collapsible-trigger" {...props} />;
}

function CollapsibleContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.Content>) {
  return (
    <CollapsiblePrimitive.Content
      data-slot="collapsible-content"
      className={cn(
        // Opening: rows go from 0fr (starting style) to 1fr. Closing: rows go back
        // to 0fr while a short fade keeps the content mounted until it is shut.
        'grid grid-rows-[1fr] transition-[grid-template-rows] duration-[260ms] ease-day starting:grid-rows-[0fr]',
        'data-[state=closed]:grid-rows-[0fr] data-[state=closed]:duration-[160ms] data-[state=closed]:ease-in',
        'data-[state=closed]:animate-day-fade-out',
      )}
      {...props}
    >
      {/* The clip has no padding of its own, so 0fr really is closed; className goes inside it. */}
      <div className="min-h-0 overflow-hidden">
        <div data-slot="collapsible-content-inner" className={className}>
          {children}
        </div>
      </div>
    </CollapsiblePrimitive.Content>
  );
}

export { Collapsible, CollapsibleContent, CollapsibleTrigger };
