import * as React from 'react';

import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const field = 'w-full rounded-control bg-sunken px-3.5 text-[15px] text-ink';

export default function SheetDemo() {
  const titleId = React.useId();
  const notesId = React.useId();
  const listId = React.useId();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="quiet">Edit details</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Task details</SheetTitle>
          <SheetDescription>Changes are saved to every device when you press Save.</SheetDescription>
        </SheetHeader>
        <div className="grid gap-5">
          <div className="grid gap-1.5">
            <label htmlFor={titleId} className="text-sm font-semibold">
              Title
            </label>
            <input id={titleId} defaultValue="Water the plants" className={cn(field, 'h-11')} />
          </div>
          <div className="grid gap-1.5">
            <label htmlFor={listId} className="text-sm font-semibold">
              List
            </label>
            <select id={listId} defaultValue="home" className={cn(field, 'h-11')}>
              <option value="home">Home</option>
              <option value="work">Work</option>
              <option value="errands">Errands</option>
            </select>
          </div>
          <div className="grid gap-1.5">
            <label htmlFor={notesId} className="text-sm font-semibold">
              Notes
            </label>
            <textarea
              id={notesId}
              rows={4}
              defaultValue="The fern by the window needs less than the others."
              className={cn(field, 'resize-none py-3')}
            />
          </div>
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="quiet">Cancel</Button>
          </SheetClose>
          <SheetClose asChild>
            <Button>Save</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
