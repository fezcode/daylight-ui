import * as React from 'react';

import { Slider } from '@/components/ui/slider';

export default function SliderDemo() {
  const keepId = React.useId();
  const [days, setDays] = React.useState([7]);
  const [hours, setHours] = React.useState([9, 17]);

  return (
    <div className="grid w-full max-w-sm gap-8">
      <div className="grid gap-4">
        <div className="flex items-baseline justify-between gap-4">
          <span id={keepId} className="font-semibold">
            Keep drops for
          </span>
          <span className="text-sm text-soft">
            {days[0]} {days[0] === 1 ? 'day' : 'days'}
          </span>
        </div>
        <Slider aria-labelledby={keepId} min={1} max={30} value={days} onValueChange={setDays} />
      </div>
      <div className="grid gap-4" data-accent="brass">
        <div className="flex items-baseline justify-between gap-4">
          <span className="font-semibold">
            Working hours
          </span>
          <span className="text-sm text-soft">
            {hours[0]}:00 to {hours[1]}:00
          </span>
        </div>
        <Slider
          thumbLabels={['Day starts', 'Day ends']}
          min={0}
          max={24}
          minStepsBetweenThumbs={1}
          value={hours}
          onValueChange={setHours}
        />
      </div>
    </div>
  );
}
