import { ArchiveIcon, ClockIcon, PlusIcon } from '@phosphor-icons/react';

import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const actions = [
  { label: 'Add task', hint: 'Add a task to Today', Icon: PlusIcon },
  { label: 'Snooze', hint: 'Snooze until tomorrow at 9:00', Icon: ClockIcon },
  { label: 'Archive', hint: 'Archive finished tasks', Icon: ArchiveIcon },
];

export default function TooltipDemo() {
  return (
    <TooltipProvider>
      <div className="flex w-fit items-center gap-1.5 rounded-full bg-panel p-1.5 shadow-pop">
        {actions.map(({ label, hint, Icon }) => (
          <Tooltip key={label}>
            <TooltipTrigger asChild>
              <Button variant="quiet" size="icon" aria-label={label} className="rounded-full">
                <Icon weight="bold" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{hint}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
