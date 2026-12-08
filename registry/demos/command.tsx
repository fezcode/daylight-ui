import * as React from 'react';
import {
  BellIcon,
  CheckSquareIcon,
  DropIcon,
  GitBranchIcon,
  GitForkIcon,
  KeyboardIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  UploadSimpleIcon,
  UserIcon,
} from '@phosphor-icons/react';

import { Button } from '@/components/ui/button';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command';
import { Kbd, KbdGroup } from '@/components/ui/kbd';

export default function CommandDemo() {
  const [open, setOpen] = React.useState(false);
  const [last, setLast] = React.useState<string | null>(null);

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  function run(label: string) {
    setLast(label);
    setOpen(false);
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <Button variant="quiet" aria-keyshortcuts="Control+K Meta+K" onClick={() => setOpen(true)}>
        <MagnifyingGlassIcon weight="bold" />
        Search the studio
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </Button>
      <p role="status" className="text-sm text-soft">
        {last ? `Last command: ${last}` : 'Press Ctrl K (or Cmd K on a Mac) to open the palette.'}
      </p>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search pages and actions" />
        <CommandList label="Commands">
          <CommandEmpty>Nothing matches that.</CommandEmpty>
          <CommandGroup heading="Go to">
            <CommandItem onSelect={() => run('Tasks')}>
              <CheckSquareIcon /> Tasks
            </CommandItem>
            <CommandItem onSelect={() => run('Drops')}>
              <DropIcon /> Drops
            </CommandItem>
            <CommandItem onSelect={() => run('Daybranch')}>
              <GitBranchIcon /> Daybranch
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading="Actions">
            <CommandItem value="New task" onSelect={() => run('New task')}>
              <PlusIcon /> New task
              <CommandShortcut>N</CommandShortcut>
            </CommandItem>
            <CommandItem value="Upload a file" onSelect={() => run('Upload a file')}>
              <UploadSimpleIcon /> Upload a file
              <CommandShortcut>U</CommandShortcut>
            </CommandItem>
            <CommandItem value="Start a branch" onSelect={() => run('Start a branch')}>
              <GitForkIcon /> Start a branch
              <CommandShortcut>B</CommandShortcut>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Settings">
            <CommandItem onSelect={() => run('Account')}>
              <UserIcon /> Account
            </CommandItem>
            <CommandItem onSelect={() => run('Notifications')}>
              <BellIcon /> Notifications
            </CommandItem>
            <CommandItem onSelect={() => run('Keyboard shortcuts')}>
              <KeyboardIcon /> Keyboard shortcuts
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </div>
  );
}
