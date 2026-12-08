import * as React from 'react';

import { Chip, ChipGroup } from '@/components/ui/chip';

const filters = ['Today', 'This week', 'Overdue', 'Done'];

export default function ChipDemo() {
  const [on, setOn] = React.useState<string[]>(['Today']);
  const toggle = (f: string) => setOn((cur) => (cur.includes(f) ? cur.filter((x) => x !== f) : [...cur, f]));
  return (
    <div className="flex flex-col gap-6">
      <ChipGroup kind="nav" aria-label="Main">
        <Chip asChild>
          <a href="#apps" aria-current="page">
            Apps
          </a>
        </Chip>
        <Chip asChild>
          <a href="#about">About</a>
        </Chip>
        <Chip asChild>
          <a href="https://fezcode.com/">fezcodex</a>
        </Chip>
      </ChipGroup>
      <ChipGroup aria-label="Show tasks" data-accent="terra">
        {filters.map((f) => (
          <Chip key={f} aria-pressed={on.includes(f)} onClick={() => toggle(f)}>
            {f}
          </Chip>
        ))}
      </ChipGroup>
    </div>
  );
}
