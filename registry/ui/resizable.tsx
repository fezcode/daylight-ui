import * as React from 'react';
import { Group, Panel, Separator } from 'react-resizable-panels';
import { DotsSixVerticalIcon } from '@phosphor-icons/react';

import { cn } from '@/lib/utils';

/*
 * Panes the reader can resize: drag the hairline between them, or focus it and
 * use the arrow keys (Home and End jump to the limits, Enter collapses a
 * collapsible pane). Sizes given as strings are percentages ("30"), numbers
 * are pixels. The line darkens a little on hover and turns ink while dragged.
 */
function ResizablePanelGroup({ className, ...props }: React.ComponentProps<typeof Group>) {
  return <Group data-slot="resizable-panel-group" className={cn('h-full w-full', className)} {...props} />;
}

function ResizablePanel(props: React.ComponentProps<typeof Panel>) {
  return <Panel data-slot="resizable-panel" {...props} />;
}

function ResizableHandle({
  withHandle = false,
  className,
  ...props
}: React.ComponentProps<typeof Separator> & {
  /** Show a small round grip in the middle of the line. */
  withHandle?: boolean;
}) {
  return (
    <Separator
      data-slot="resizable-handle"
      className={cn(
        'relative flex shrink-0 items-center justify-center bg-line transition-colors duration-200 ease-day',
        // A 1px line across the group (the library widens the hit area itself).
        'aria-[orientation=vertical]:w-px aria-[orientation=horizontal]:h-px',
        'data-[separator=hover]:bg-wash-strong data-[separator=active]:bg-ink data-[separator=focus]:bg-ink',
        'data-[separator=disabled]:opacity-50',
        // Turn the grip on its side when the line runs across.
        'aria-[orientation=horizontal]:[&>[data-slot=resizable-grip]]:rotate-90',
        className,
      )}
      {...props}
    >
      {withHandle && (
        <div
          data-slot="resizable-grip"
          className="z-10 flex h-8 w-5 shrink-0 items-center justify-center rounded-full bg-panel text-soft shadow-pop"
        >
          <DotsSixVerticalIcon weight="bold" aria-hidden="true" className="size-3.5" />
        </div>
      )}
    </Separator>
  );
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup };
