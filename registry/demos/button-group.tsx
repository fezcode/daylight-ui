import * as React from 'react';
import { CaretDownIcon, CaretLeftIcon, CaretRightIcon, MinusIcon, PlusIcon } from '@phosphor-icons/react';

import { Button } from '@/components/ui/button';
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from '@/components/ui/button-group';

const TASKS = ['Call the plumber', 'Renew the passport', 'Book the dentist'];

export default function ButtonGroupDemo() {
  const [index, setIndex] = React.useState(0);
  const [zoom, setZoom] = React.useState(100);

  return (
    <div className="flex flex-col items-start gap-5">
      <div className="flex items-center gap-3">
        <ButtonGroup aria-label="Task navigation">
          <Button
            variant="light"
            size="icon"
            aria-label="Previous task"
            disabled={index === 0}
            onClick={() => setIndex((i) => i - 1)}
          >
            <CaretLeftIcon weight="bold" />
          </Button>
          <Button
            variant="light"
            size="icon"
            aria-label="Next task"
            disabled={index === TASKS.length - 1}
            onClick={() => setIndex((i) => i + 1)}
          >
            <CaretRightIcon weight="bold" />
          </Button>
        </ButtonGroup>
        <p className="text-sm text-soft">
          <span className="font-semibold text-ink">{TASKS[index]}</span> ({index + 1} of {TASKS.length})
        </p>
      </div>

      <ButtonGroup aria-label="Save">
        <Button>Save task</Button>
        <Button size="icon" aria-label="More ways to save">
          <CaretDownIcon weight="bold" />
        </Button>
      </ButtonGroup>

      <ButtonGroup aria-label="Due">
        <ButtonGroupText className="hidden sm:flex">Due</ButtonGroupText>
        <Button variant="quiet" size="sm">Today</Button>
        <Button variant="quiet" size="sm">Tomorrow</Button>
        <ButtonGroupSeparator />
        <Button variant="quiet" size="sm">Pick a date</Button>
      </ButtonGroup>

      <div className="flex items-center gap-3">
        <ButtonGroup orientation="vertical" aria-label="Zoom">
          <Button variant="light" size="icon-sm" aria-label="Zoom in" onClick={() => setZoom((z) => Math.min(z + 25, 200))}>
            <PlusIcon weight="bold" />
          </Button>
          <Button variant="light" size="icon-sm" aria-label="Zoom out" onClick={() => setZoom((z) => Math.max(z - 25, 50))}>
            <MinusIcon weight="bold" />
          </Button>
        </ButtonGroup>
        <p className="text-sm text-soft">Board at {zoom}%</p>
      </div>
    </div>
  );
}
