import * as React from 'react';

import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

const OPTIONS = [
  { value: 'due', label: 'At the due time' },
  { value: 'hour', label: 'An hour before' },
  { value: 'day', label: 'The day before' },
  { value: 'morning', label: 'Every morning, on paid plans', disabled: true },
];

export default function RadioGroupDemo() {
  const id = React.useId();
  return (
    <div className="grid w-full max-w-sm gap-4 rounded-card bg-panel p-5">
      <p id={`${id}-title`} className="font-semibold">
        Remind me
      </p>
      <RadioGroup defaultValue="hour" aria-labelledby={`${id}-title`}>
        {OPTIONS.map((option) => (
          <div key={option.value} className="flex items-center gap-3">
            <RadioGroupItem id={`${id}-${option.value}`} value={option.value} disabled={option.disabled} />
            <Label htmlFor={`${id}-${option.value}`} className="font-normal">
              {option.label}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
}
