import * as React from 'react';

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function SelectDemo() {
  const listId = React.useId();
  const listLabelId = React.useId();
  const reminderId = React.useId();
  const reminderLabelId = React.useId();

  return (
    <div className="grid w-full max-w-xs gap-5">
      <div className="grid gap-2">
        <label id={listLabelId} htmlFor={listId} className="text-sm font-semibold">
          List
        </label>
        <Select defaultValue="inbox">
          <SelectTrigger id={listId}>
            <SelectValue placeholder="Choose a list" />
          </SelectTrigger>
          <SelectContent aria-labelledby={listLabelId}>
            <SelectGroup>
              <SelectLabel>Personal</SelectLabel>
              <SelectItem value="inbox">Inbox</SelectItem>
              <SelectItem value="groceries">Groceries</SelectItem>
              <SelectItem value="reading">Reading list</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>Work</SelectLabel>
              <SelectItem value="launch">Spring launch</SelectItem>
              <SelectItem value="archived" disabled>
                Archived projects
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-2">
        <label id={reminderLabelId} htmlFor={reminderId} className="text-sm font-semibold">
          Remind me
        </label>
        <Select>
          <SelectTrigger id={reminderId}>
            <SelectValue placeholder="No reminder" />
          </SelectTrigger>
          <SelectContent aria-labelledby={reminderLabelId}>
            <SelectItem value="due">At the due time</SelectItem>
            <SelectItem value="10m">10 minutes before</SelectItem>
            <SelectItem value="1h">1 hour before</SelectItem>
            <SelectItem value="1d">The day before</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
