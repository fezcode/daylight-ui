import * as React from 'react';
import {
  CopyIcon,
  DeviceMobileIcon,
  DownloadSimpleIcon,
  FileZipIcon,
  LaptopIcon,
  LinkIcon,
  MonitorIcon,
  PencilSimpleIcon,
  ShareNetworkIcon,
  TrashIcon,
} from '@phosphor-icons/react';

import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from '@/components/ui/context-menu';

export default function ContextMenuDemo() {
  const [keep, setKeep] = React.useState(true);
  const [expires, setExpires] = React.useState('week');
  const hintId = React.useId();

  return (
    <div className="grid w-full max-w-sm gap-2">
      <ContextMenu>
        <ContextMenuTrigger asChild>
          <button
            type="button"
            aria-describedby={hintId}
            className="flex w-full cursor-default items-center gap-4 rounded-card bg-panel p-4 text-left transition-colors duration-200 ease-day data-[state=open]:bg-sunken"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-control bg-sage-tint text-sage-ink">
              <FileZipIcon className="size-6" />
            </span>
            <span className="min-w-0">
              <span className="block truncate font-semibold">trip-photos.zip</span>
              <span className="block text-sm text-soft">248 MB, from your phone, 2 hours ago</span>
            </span>
          </button>
        </ContextMenuTrigger>
        <ContextMenuContent aria-label="File actions" className="w-60">
          <ContextMenuGroup>
            <ContextMenuItem>
              <DownloadSimpleIcon /> Download
              <ContextMenuShortcut>D</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              <LinkIcon /> Copy link
              <ContextMenuShortcut>L</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              <PencilSimpleIcon /> Rename
            </ContextMenuItem>
            <ContextMenuItem>
              <CopyIcon /> Duplicate
            </ContextMenuItem>
            <ContextMenuSub>
              <ContextMenuSubTrigger>
                <ShareNetworkIcon /> Send to
              </ContextMenuSubTrigger>
              <ContextMenuSubContent>
                <ContextMenuItem>
                  <DeviceMobileIcon /> Phone
                </ContextMenuItem>
                <ContextMenuItem>
                  <LaptopIcon /> Laptop
                </ContextMenuItem>
                <ContextMenuItem>
                  <MonitorIcon /> Studio desktop
                </ContextMenuItem>
              </ContextMenuSubContent>
            </ContextMenuSub>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuCheckboxItem checked={keep} onCheckedChange={setKeep}>
            Keep on this device
          </ContextMenuCheckboxItem>
          <ContextMenuSeparator />
          <ContextMenuLabel inset>Expires</ContextMenuLabel>
          <ContextMenuRadioGroup value={expires} onValueChange={setExpires}>
            <ContextMenuRadioItem value="day">After a day</ContextMenuRadioItem>
            <ContextMenuRadioItem value="week">After a week</ContextMenuRadioItem>
            <ContextMenuRadioItem value="never">Never</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
          <ContextMenuSeparator />
          <ContextMenuItem variant="danger">
            <TrashIcon /> Delete file
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
      <p id={hintId} className="px-1 text-sm text-soft">
        Right-click the file, or press the menu key, for more actions.
      </p>
    </div>
  );
}
