import * as React from 'react';

import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from '@/components/ui/native-select';

export default function NativeSelectDemo() {
  const repeatId = React.useId();
  const listId = React.useId();
  const [repeat, setRepeat] = React.useState('never');

  return (
    <div className="grid w-full max-w-xs gap-5">
      <div className="grid gap-2">
        <label htmlFor={repeatId} className="text-sm font-semibold">
          Repeat
        </label>
        <NativeSelect id={repeatId} value={repeat} onChange={(event) => setRepeat(event.target.value)}>
          <NativeSelectOption value="never">Never</NativeSelectOption>
          <NativeSelectOption value="daily">Every day</NativeSelectOption>
          <NativeSelectOption value="weekdays">Every weekday</NativeSelectOption>
          <NativeSelectOption value="weekly">Every week</NativeSelectOption>
          <NativeSelectOption value="monthly">Every month</NativeSelectOption>
        </NativeSelect>
        <p className="text-sm text-soft">
          {repeat === 'never' ? 'This task happens once.' : 'A new copy appears when you finish this one.'}
        </p>
      </div>
      <div className="grid gap-2">
        <label htmlFor={listId} className="text-sm font-semibold">
          Move to list
        </label>
        <NativeSelect id={listId} size="sm" defaultValue="groceries">
          <NativeSelectOptGroup label="Personal">
            <NativeSelectOption value="inbox">Inbox</NativeSelectOption>
            <NativeSelectOption value="groceries">Groceries</NativeSelectOption>
          </NativeSelectOptGroup>
          <NativeSelectOptGroup label="Work">
            <NativeSelectOption value="launch">Spring launch</NativeSelectOption>
            <NativeSelectOption value="archived" disabled>
              Archived projects
            </NativeSelectOption>
          </NativeSelectOptGroup>
        </NativeSelect>
      </div>
    </div>
  );
}
