import * as React from 'react';

import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

const TASKS = [
  { id: 'compost', title: 'Buy compost' },
  { id: 'fig', title: 'Repot the fig' },
  { id: 'seeds', title: 'Order tomato seeds' },
];

export default function CheckboxDemo() {
  const id = React.useId();
  const [done, setDone] = React.useState<Record<string, boolean>>({ compost: true });
  const count = TASKS.filter((task) => done[task.id]).length;
  const all = count === TASKS.length ? true : count > 0 ? 'indeterminate' : false;

  return (
    <div className="grid w-full max-w-sm gap-4 rounded-card bg-panel p-5">
      <div className="flex items-center gap-3">
        <Checkbox
          id={`${id}-all`}
          checked={all}
          onCheckedChange={(value) =>
            setDone(Object.fromEntries(TASKS.map((task) => [task.id, value === true])))
          }
        />
        <Label htmlFor={`${id}-all`}>Today's tasks</Label>
        <span className="ml-auto text-sm text-soft">
          {count} of {TASKS.length} done
        </span>
      </div>
      <ul className="grid gap-3 border-t border-line pt-4">
        {TASKS.map((task) => (
          <li key={task.id} className="flex items-center gap-3">
            <Checkbox
              id={`${id}-${task.id}`}
              checked={done[task.id] ?? false}
              onCheckedChange={(value) => setDone((prev) => ({ ...prev, [task.id]: value === true }))}
            />
            <Label htmlFor={`${id}-${task.id}`} className="font-normal">
              {task.title}
            </Label>
          </li>
        ))}
        <li className="flex items-center gap-3">
          <Checkbox id={`${id}-rent`} defaultChecked disabled />
          <Label htmlFor={`${id}-rent`} className="font-normal">
            Pay the studio rent
          </Label>
        </li>
      </ul>
    </div>
  );
}
