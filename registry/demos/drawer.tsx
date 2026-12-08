import * as React from 'react';
import { CheckIcon } from '@phosphor-icons/react';

import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { cn } from '@/lib/utils';

const LISTS = [
  { id: 'today', name: 'Today', detail: '4 tasks', dot: 'bg-terra' },
  { id: 'week', name: 'This week', detail: '9 tasks', dot: 'bg-brass-deep' },
  { id: 'errands', name: 'Errands', detail: '3 tasks', dot: 'bg-sage' },
  { id: 'someday', name: 'Someday', detail: '12 tasks', dot: 'bg-indigo' },
] as const;

type ListId = (typeof LISTS)[number]['id'];

export default function DrawerDemo() {
  const [list, setList] = React.useState<ListId>('today');
  const [moved, setMoved] = React.useState(false);
  const current = LISTS.find((item) => item.id === list) ?? LISTS[0];

  return (
    <div className="grid w-full max-w-sm gap-3">
      <div className="flex items-center justify-between gap-4 rounded-card bg-panel p-5">
        <div className="grid gap-0.5">
          <p className="font-semibold">Water the plants</p>
          <p className="text-sm text-soft">In {current.name}</p>
        </div>
        <Drawer>
          <DrawerTrigger asChild>
            <Button variant="quiet" size="sm">
              Move to list
            </Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Move task</DrawerTitle>
              <DrawerDescription>Choose a list for “Water the plants”.</DrawerDescription>
            </DrawerHeader>
            <div className="grid gap-1 px-3">
              {LISTS.map((item) => {
                const selected = item.id === list;
                return (
                  <DrawerClose asChild key={item.id}>
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setList(item.id);
                        setMoved(item.id !== list);
                      }}
                      className={cn(
                        'flex h-14 w-full cursor-pointer items-center gap-3.5 rounded-control px-4 text-left',
                        'transition-colors duration-200 ease-day hover:bg-wash',
                        selected && 'bg-accent-tint text-accent-ink hover:bg-accent-tint',
                      )}
                    >
                      <span aria-hidden="true" className={cn('size-3 shrink-0 rounded-full', item.dot)} />
                      <span className="flex-1 text-[15px] font-semibold">{item.name}</span>
                      <span className={cn('text-sm', selected ? 'text-accent-ink' : 'text-soft')}>{item.detail}</span>
                      <CheckIcon
                        weight="bold"
                        aria-hidden="true"
                        className={cn('size-4 shrink-0', !selected && 'invisible')}
                      />
                    </button>
                  </DrawerClose>
                );
              })}
            </div>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button variant="quiet">Cancel</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </div>
      <p role="status" className="px-1 text-sm font-medium text-accent-ink">
        {moved && `Moved to ${current.name}.`}
      </p>
    </div>
  );
}
