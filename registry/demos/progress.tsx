import * as React from 'react';

import { Progress } from '@/components/ui/progress';

export default function ProgressDemo() {
  const upload = React.useId();
  const sprint = React.useId();
  const guide = React.useId();
  return (
    <div className="flex max-w-md flex-col gap-6 rounded-card bg-panel p-6">
      <div className="grid gap-2">
        <div className="flex items-baseline justify-between gap-4 text-[15px]">
          <span id={upload} className="font-medium">
            Uploading IMG_4471.HEIC
          </span>
          <span className="text-sm text-soft">68%</span>
        </div>
        <Progress value={68} aria-labelledby={upload} />
      </div>
      <div className="grid gap-2" data-accent="terra">
        <div className="flex items-baseline justify-between gap-4 text-[15px]">
          <span id={sprint} className="font-medium">
            Sprint 14
          </span>
          <span className="text-sm text-soft">12 of 20 tasks</span>
        </div>
        <Progress value={12} max={20} getValueLabel={(v, m) => `${v} of ${m} tasks`} aria-labelledby={sprint} />
      </div>
      <div className="grid gap-2" data-accent="indigo">
        <div className="flex items-baseline justify-between gap-4 text-[15px]">
          <span id={guide} className="font-medium">
            Publishing the guide
          </span>
          <span className="text-sm text-soft">Waiting for the server</span>
        </div>
        <Progress value={null} aria-labelledby={guide} />
      </div>
    </div>
  );
}
