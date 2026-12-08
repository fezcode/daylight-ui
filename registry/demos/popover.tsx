import * as React from 'react';
import { LinkIcon } from '@phosphor-icons/react';

import { Button } from '@/components/ui/button';
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

const LINK = 'https://drops.fezcode.studio/d/7kq2m';

export default function PopoverDemo() {
  const titleId = React.useId();
  const inputId = React.useId();
  const [copied, setCopied] = React.useState(false);

  return (
    <Popover onOpenChange={(open) => !open && setCopied(false)}>
      <PopoverTrigger asChild>
        <Button variant="quiet">
          <LinkIcon weight="bold" /> Share drop
        </Button>
      </PopoverTrigger>
      <PopoverContent aria-labelledby={titleId} className="grid w-80 gap-4">
        <div className="grid gap-1">
          <p id={titleId} className="font-display text-xl leading-tight font-bold tracking-display">
            Share this drop
          </p>
          <p className="text-sm text-soft">Anyone with the link can download photos-march.zip for 7 days.</p>
        </div>
        <div className="grid gap-1.5">
          <label htmlFor={inputId} className="text-sm font-semibold">
            Link
          </label>
          <input
            id={inputId}
            readOnly
            value={LINK}
            className="h-11 w-full rounded-control bg-sunken px-3.5 text-[15px] text-ink"
          />
        </div>
        <div className="flex justify-end gap-2">
          <PopoverClose asChild>
            <Button size="sm" variant="quiet">
              Done
            </Button>
          </PopoverClose>
          <Button
            size="sm"
            onClick={() => {
              navigator.clipboard?.writeText(LINK)?.catch(() => {});
              setCopied(true);
            }}
          >
            {copied ? 'Copied' : 'Copy link'}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
