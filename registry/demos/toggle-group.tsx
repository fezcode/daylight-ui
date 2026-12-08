import * as React from 'react';
import { CalendarBlankIcon, KanbanIcon, ListBulletsIcon } from '@phosphor-icons/react';

import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

export default function ToggleGroupDemo() {
  const [view, setView] = React.useState('list');
  return (
    <div className="flex flex-col items-start gap-5">
      <ToggleGroup
        type="single"
        aria-label="View"
        value={view}
        onValueChange={(next) => {
          // Keep one view chosen: pressing the current one again does nothing.
          if (next) setView(next);
        }}
      >
        <ToggleGroupItem value="list">
          <ListBulletsIcon weight="bold" /> List
        </ToggleGroupItem>
        <ToggleGroupItem value="board">
          <KanbanIcon weight="bold" /> Board
        </ToggleGroupItem>
        <ToggleGroupItem value="calendar">
          <CalendarBlankIcon weight="bold" /> Calendar
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="multiple" variant="outline" size="sm" aria-label="Show tasks" defaultValue={['mine']}>
        <ToggleGroupItem value="mine">Assigned to me</ToggleGroupItem>
        <ToggleGroupItem value="due">Has a due date</ToggleGroupItem>
        <ToggleGroupItem value="flagged">Flagged</ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
