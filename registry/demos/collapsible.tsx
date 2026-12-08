import { CaretDownIcon } from '@phosphor-icons/react';

import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

const people = [
  { name: 'Ayşe Demir', access: 'Can download', initials: 'AD' },
  { name: 'Mert Kaya', access: 'Can download', initials: 'MK' },
  { name: 'Selin Aksoy', access: 'Link expires in 2 days', initials: 'SA' },
];

export default function CollapsibleDemo() {
  return (
    <Collapsible data-accent="sage" className="w-full max-w-md rounded-card bg-panel p-5 shadow-pop">
      <div className="flex items-center justify-between gap-4">
        <div className="grid min-w-0 gap-0.5">
          <p className="truncate text-[15px] font-semibold">Site photos.zip</p>
          <p className="text-sm text-soft">148 MB, shared with 3 people</p>
        </div>
        <CollapsibleTrigger asChild>
          <Button variant="quiet" size="sm" className="[&[data-state=open]>svg]:rotate-180">
            People with access
            <CaretDownIcon weight="bold" aria-hidden="true" className="transition-transform duration-300 ease-day" />
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <ul className="grid gap-1 pt-4">
          {people.map(({ name, access, initials }) => (
            <li key={name} className="flex items-center gap-3 rounded-control px-2 py-2">
              <span
                aria-hidden="true"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-accent-tint text-[13px] font-semibold text-accent-ink"
              >
                {initials}
              </span>
              <span className="grid min-w-0 gap-0.5">
                <span className="truncate text-[15px] font-medium">{name}</span>
                <span className="text-[13px] text-soft">{access}</span>
              </span>
            </li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  );
}
