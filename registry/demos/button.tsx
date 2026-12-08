import { ArrowRightIcon, PlusIcon, TrashIcon } from '@phosphor-icons/react';

import { Button } from '@/components/ui/button';

export default function ButtonDemo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <Button>Create task</Button>
        <Button variant="quiet">Cancel</Button>
        <Button variant="accent">
          Open Drops <ArrowRightIcon weight="bold" />
        </Button>
        <Button variant="outline">Export</Button>
        <Button variant="danger">
          <TrashIcon weight="bold" /> Delete
        </Button>
        <Button variant="link">Read the guide</Button>
      </div>
      <div className="flex flex-wrap items-center gap-3 rounded-tile bg-terra-tint p-6">
        <Button variant="light">On a tint</Button>
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
        <Button size="icon" aria-label="Add">
          <PlusIcon weight="bold" />
        </Button>
        <Button disabled>Saving</Button>
      </div>
    </div>
  );
}
