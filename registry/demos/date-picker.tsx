import * as React from 'react';
import { differenceInCalendarDays } from 'date-fns';
import type { DateRange } from 'react-day-picker';

import { DatePicker, DateRangePicker } from '@/components/ui/date-picker';

// A fixed "today" keeps the example (and its presets) the same on every visit.
const TODAY = new Date(2026, 11, 8);

export default function DatePickerDemo() {
  const dueId = React.useId();
  const dueLabelId = React.useId();
  const sprintId = React.useId();
  const sprintLabelId = React.useId();
  const [sprint, setSprint] = React.useState<DateRange | undefined>({
    from: new Date(2026, 11, 14),
    to: new Date(2026, 11, 18),
  });

  const days = sprint?.from && sprint.to ? differenceInCalendarDays(sprint.to, sprint.from) + 1 : 0;

  return (
    <div className="grid w-full max-w-xs gap-5">
      <div className="grid gap-2">
        <label id={dueLabelId} htmlFor={dueId} className="text-sm font-semibold">
          Due date
        </label>
        <DatePicker id={dueId} aria-labelledby={dueLabelId} defaultValue={new Date(2026, 11, 12)} today={TODAY} />
      </div>
      <div className="grid gap-2">
        <label id={sprintLabelId} htmlFor={sprintId} className="text-sm font-semibold">
          Sprint
        </label>
        <DateRangePicker
          id={sprintId}
          aria-labelledby={sprintLabelId}
          value={sprint}
          onValueChange={setSprint}
          presets
          today={TODAY}
        />
        <p className="text-sm text-soft">
          {days ? `${days} ${days === 1 ? 'day' : 'days'} for the spring launch tasks.` : 'Choose the first and last day.'}
        </p>
      </div>
    </div>
  );
}
