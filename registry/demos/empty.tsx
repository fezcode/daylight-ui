import { CalendarCheckIcon, UploadSimpleIcon } from '@phosphor-icons/react';

import { Button } from '@/components/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';

export default function EmptyDemo() {
  return (
    <div className="grid w-full gap-4 md:grid-cols-2">
      <Empty className="bg-panel">
        <EmptyHeader>
          <EmptyMedia variant="shapes" />
          <EmptyTitle>No drops yet</EmptyTitle>
          <EmptyDescription>
            Files you send from another device show up here. Each one deletes itself after an hour.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button>
            <UploadSimpleIcon weight="bold" />
            Upload a file
          </Button>
          <Button variant="quiet">Send from your phone</Button>
        </EmptyContent>
      </Empty>

      <Empty className="bg-sunken">
        <EmptyHeader>
          <EmptyMedia data-accent="sage">
            <CalendarCheckIcon weight="bold" />
          </EmptyMedia>
          <EmptyTitle>Nothing due today</EmptyTitle>
          <EmptyDescription>Enjoy the quiet. Tasks with a due date for today will show up here.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="light">See upcoming</Button>
        </EmptyContent>
      </Empty>
    </div>
  );
}
