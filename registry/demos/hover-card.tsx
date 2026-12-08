import { CalendarBlankIcon } from '@phosphor-icons/react';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';

export default function HoverCardDemo() {
  return (
    <p className="max-w-sm text-[15px]">
      <HoverCard openDelay={300} closeDelay={200}>
        <HoverCardTrigger asChild>
          <a
            href="https://drops.fezcode.studio/people/mira"
            className="font-semibold text-accent-ink underline decoration-2 underline-offset-4"
          >
            @mira
          </a>
        </HoverCardTrigger>
        <HoverCardContent>
          <div className="flex gap-4">
            <Avatar size="lg">
              <AvatarFallback name="Mira Aydın" />
            </Avatar>
            <div className="grid gap-1">
              <p className="font-display text-xl leading-tight font-bold tracking-display">Mira Aydın</p>
              <p className="text-sm text-soft">@mira</p>
              <p className="mt-1 text-sm">Photographs the studio and sends most of what lands in your Drops.</p>
              <p className="mt-1 flex items-center gap-1.5 text-[13px] text-soft">
                <CalendarBlankIcon aria-hidden className="size-4" />
                Joined in March 2024
              </p>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>{' '}
      shared trip-photos.zip with you, 2 hours ago.
    </p>
  );
}
