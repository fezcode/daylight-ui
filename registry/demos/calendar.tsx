import * as React from 'react';
import { format } from 'date-fns';

import { Calendar } from '@/components/ui/calendar';

export default function CalendarDemo() {
  const [due, setDue] = React.useState<Date | undefined>(new Date(2026, 11, 12));

  return (
    <div className="grid w-fit gap-4 rounded-card bg-panel p-5">
      <Calendar mode="single" selected={due} onSelect={setDue} defaultMonth={new Date(2026, 11, 1)} />
      <p className="px-1 text-sm text-soft">
        {due ? (
          <>
            Due <span className="font-semibold text-ink">{format(due, 'EEEE d MMMM')}</span>
          </>
        ) : (
          'No due date. Pick a day to add one.'
        )}
      </p>
    </div>
  );
}
