import * as React from 'react';
import {
  DotsThreeIcon,
  DownloadSimpleIcon,
  FileAudioIcon,
  FileIcon,
  FileImageIcon,
  FilePdfIcon,
  FileTextIcon,
  FileVideoIcon,
  FileZipIcon,
  LinkSimpleIcon,
  TrashIcon,
  XIcon,
} from '@phosphor-icons/react';

import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { Flow } from '@/components/ui/flow';
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '@/components/ui/item';
import { Logo } from '@/components/ui/mark';
import { Progress } from '@/components/ui/progress';
import { Toaster, toast } from '@/components/ui/toast';

/*
 * Drops: put a file in on one device, take it out on another. Files delete
 * themselves after an hour and the whole drop holds 2 GB. The drop zone is a
 * Flow surface that surges while a file is held over it.
 */
const CAP = 2_000_000_000;
const TTL_MINUTES = 60;
const LINK_BASE = 'https://drops.fezcode.studio/d/';

type Drop = { id: string; name: string; size: number; minutesLeft: number };
type Upload = { id: string; name: string; size: number; progress: number };
type State = { drops: Drop[]; uploads: Upload[] };
type Action =
  | { type: 'add'; uploads: Upload[] }
  | { type: 'tick' }
  | { type: 'cancel'; id: string }
  | { type: 'delete'; id: string };

const INITIAL: State = {
  uploads: [],
  drops: [
    { id: 'k7p2qa', name: 'site-photos-december.zip', size: 820_000_000, minutesLeft: 52 },
    { id: 'm3xv8d', name: 'standup-recording.mp4', size: 356_000_000, minutesLeft: 41 },
    { id: 'r9tw4c', name: 'kitchen-plan.pdf', size: 4_200_000, minutesLeft: 33 },
    { id: 'b2hn6e', name: 'IMG_2048.heic', size: 3_100_000, minutesLeft: 18 },
    { id: 'f5jy1s', name: 'notes-for-tuesday.txt', size: 12_000, minutesLeft: 6 },
  ],
};

/** How far an upload gets per tick: small files are quick, big ones take a while. */
function stepFor(size: number) {
  return Math.min(34, Math.max(4, Math.round(600_000_000 / Math.max(size, 1))));
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'add':
      return { ...state, uploads: [...state.uploads, ...action.uploads] };
    case 'tick': {
      const landed: Drop[] = [];
      const uploads: Upload[] = [];
      for (const upload of state.uploads) {
        const progress = Math.min(100, upload.progress + stepFor(upload.size));
        if (progress >= 100) {
          landed.unshift({ id: upload.id, name: upload.name, size: upload.size, minutesLeft: TTL_MINUTES });
        } else {
          uploads.push({ ...upload, progress });
        }
      }
      return { drops: [...landed, ...state.drops], uploads };
    }
    case 'cancel':
      return { ...state, uploads: state.uploads.filter((upload) => upload.id !== action.id) };
    case 'delete':
      return { ...state, drops: state.drops.filter((drop) => drop.id !== action.id) };
  }
}

function formatSize(bytes: number) {
  const trim = (n: number) => (n >= 10 ? Math.round(n).toString() : n.toFixed(1).replace(/\.0$/, ''));
  if (bytes >= 1e9) return `${trim(bytes / 1e9)} GB`;
  if (bytes >= 1e6) return `${trim(bytes / 1e6)} MB`;
  if (bytes >= 1e3) return `${Math.round(bytes / 1e3)} KB`;
  return `${bytes} B`;
}

function expiresIn(minutes: number) {
  if (minutes >= 60) return 'Deletes itself in 1 hour';
  return `Deletes itself in ${minutes} min`;
}

function FileKindIcon({ name }: { name: string }) {
  const ext = name.includes('.') ? (name.split('.').pop() ?? '').toLowerCase() : '';
  if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'heic', 'svg'].includes(ext)) return <FileImageIcon weight="bold" />;
  if (['mp4', 'mov', 'webm', 'mkv'].includes(ext)) return <FileVideoIcon weight="bold" />;
  if (['mp3', 'wav', 'flac', 'm4a'].includes(ext)) return <FileAudioIcon weight="bold" />;
  if (['zip', 'tar', 'gz', '7z', 'rar'].includes(ext)) return <FileZipIcon weight="bold" />;
  if (ext === 'pdf') return <FilePdfIcon weight="bold" />;
  if (['txt', 'md', 'csv', 'json'].includes(ext)) return <FileTextIcon weight="bold" />;
  return <FileIcon weight="bold" />;
}

export default function DropsUploadBlock() {
  const zoneTitleId = React.useId();
  const uploadingTitleId = React.useId();
  const dropsTitleId = React.useId();
  const storageLabelId = React.useId();

  const [state, dispatch] = React.useReducer(reducer, INITIAL);
  const [surging, setSurging] = React.useState(false);
  const dragDepth = React.useRef(0);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const counter = React.useRef(0);

  const { drops, uploads } = state;
  const used =
    drops.reduce((sum, drop) => sum + drop.size, 0) + uploads.reduce((sum, upload) => sum + upload.size, 0);
  const usedLabel = `${formatSize(used)} of ${formatSize(CAP)}`;

  // Uploads move along while there are any; a real app would follow the request's progress.
  const uploading = uploads.length > 0;
  React.useEffect(() => {
    if (!uploading) return;
    const timer = window.setInterval(() => dispatch({ type: 'tick' }), 400);
    return () => window.clearInterval(timer);
  }, [uploading]);

  function addFiles(files: File[]) {
    if (files.length === 0) return;
    let room = CAP - used;
    const accepted: Upload[] = [];
    const skipped: string[] = [];
    for (const file of files) {
      if (file.size > room) {
        skipped.push(file.name);
        continue;
      }
      room -= file.size;
      counter.current += 1;
      accepted.push({ id: `new-${counter.current}`, name: file.name, size: file.size, progress: 0 });
    }
    if (accepted.length > 0) dispatch({ type: 'add', uploads: accepted });
    if (skipped.length > 0) {
      toast.error(skipped.length === 1 ? `No room for ${skipped[0]}` : `No room for ${skipped.length} files`, {
        description: 'Drops holds 2 GB at a time. Delete something or wait for it to expire.',
      });
    }
  }

  function onDragEnter(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    dragDepth.current += 1;
    setSurging(true);
  }

  function onDragOver(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
  }

  function onDragLeave() {
    // dragleave also fires when moving between children; only stop once the pointer is out.
    dragDepth.current = Math.max(0, dragDepth.current - 1);
    if (dragDepth.current === 0) setSurging(false);
  }

  function onDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    dragDepth.current = 0;
    setSurging(false);
    addFiles(event.dataTransfer ? Array.from(event.dataTransfer.files) : []);
  }

  function onChoose(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.currentTarget.files ?? []);
    // Clear it so choosing the same file again still counts.
    event.currentTarget.value = '';
    addFiles(files);
  }

  async function copyLink(drop: Drop) {
    try {
      await navigator.clipboard?.writeText(LINK_BASE + drop.id);
      toast.success('Link copied', { description: `Anyone with it can download ${drop.name} for ${drop.minutesLeft} min.` });
    } catch {
      toast.error("Couldn't copy the link", { description: 'Your browser blocked the clipboard.' });
    }
  }

  function deleteDrop(drop: Drop) {
    dispatch({ type: 'delete', id: drop.id });
    toast('Deleted', { description: `${drop.name} is gone from every device.` });
  }

  return (
    <div data-accent="sage" className="min-h-svh bg-paper text-ink">
      <header className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-4 py-5 sm:px-8">
        <Logo>Drops</Logo>
        <div className="grid w-full gap-2 sm:w-64">
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span id={storageLabelId} className="font-semibold">
              Storage
            </span>
            <span className="text-soft tabular-nums">{usedLabel}</span>
          </div>
          <Progress value={used} max={CAP} aria-labelledby={storageLabelId} getValueLabel={() => usedLabel} />
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl gap-10 px-4 pb-16 sm:px-8">
        <section aria-labelledby={zoneTitleId}>
          <Flow
            palette="sage"
            surging={surging}
            data-surging={surging || undefined}
            onDragEnter={onDragEnter}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            className={cn(
              'rounded-tile transition-[transform,box-shadow] duration-500 ease-day',
              surging && 'scale-[1.01] shadow-float',
            )}
          >
            <div className="flex flex-col items-center gap-5 px-6 py-14 text-center sm:px-10 sm:py-20">
              <h1 id={zoneTitleId} className="font-display text-[40px] leading-none font-bold tracking-display sm:text-[56px]">
                Put a file in
              </h1>
              <p aria-live="polite" className="max-w-md text-[17px] leading-relaxed text-ink/75 text-pretty">
                {surging
                  ? 'Let go to drop it in.'
                  : 'Drag files here or choose them, then take them out on another device. Everything deletes itself after an hour.'}
              </p>
              <Button size="lg" onClick={() => inputRef.current?.click()}>
                Choose files
              </Button>
              <input ref={inputRef} type="file" multiple hidden aria-label="Files to drop" onChange={onChoose} />
              <p className="text-sm text-ink/65">Up to 2 GB at a time.</p>
            </div>
          </Flow>
        </section>

        {uploads.length > 0 && (
          <section aria-labelledby={uploadingTitleId} className="grid gap-4">
            <h2 id={uploadingTitleId} className="font-display text-[26px] leading-tight font-bold tracking-display">
              Uploading
            </h2>
            <ul className="grid gap-2">
              {uploads.map((upload) => (
                <li key={upload.id}>
                  <Item variant="outline">
                    <ItemMedia variant="icon">
                      <FileKindIcon name={upload.name} />
                    </ItemMedia>
                    <ItemContent className="gap-2">
                      <ItemTitle className="max-w-full">
                        <span className="min-w-0 truncate">{upload.name}</span>
                      </ItemTitle>
                      <Progress value={upload.progress} aria-label={`Uploading ${upload.name}`} />
                      <ItemDescription className="tabular-nums">
                        {upload.progress}% of {formatSize(upload.size)}
                      </ItemDescription>
                    </ItemContent>
                    <ItemActions>
                      <Button
                        variant="quiet"
                        size="icon-sm"
                        aria-label={`Cancel ${upload.name}`}
                        onClick={() => dispatch({ type: 'cancel', id: upload.id })}
                      >
                        <XIcon weight="bold" />
                      </Button>
                    </ItemActions>
                  </Item>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby={dropsTitleId} className="grid gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <h2 id={dropsTitleId} className="font-display text-[26px] leading-tight font-bold tracking-display">
              Your drops
            </h2>
            {drops.length > 0 && (
              <Badge variant="accent">
                {drops.length} {drops.length === 1 ? 'file' : 'files'}
              </Badge>
            )}
          </div>

          {drops.length === 0 ? (
            <Empty className="bg-sunken">
              <EmptyHeader>
                <EmptyMedia variant="shapes" />
                <EmptyTitle>No drops right now</EmptyTitle>
                <EmptyDescription>Files you put in show up here for an hour, then delete themselves.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            <ul className="grid gap-2">
              {drops.map((drop) => (
                <li key={drop.id}>
                  <Item variant="outline">
                    <ItemMedia variant="icon">
                      <FileKindIcon name={drop.name} />
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle className="max-w-full">
                        <span className="min-w-0 truncate">{drop.name}</span>
                      </ItemTitle>
                      <ItemDescription>
                        {formatSize(drop.size)} · {expiresIn(drop.minutesLeft)}
                      </ItemDescription>
                    </ItemContent>
                    <ItemActions>
                      <Button
                        variant="quiet"
                        size="icon-sm"
                        aria-label={`Copy link to ${drop.name}`}
                        onClick={() => void copyLink(drop)}
                      >
                        <LinkSimpleIcon weight="bold" />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="quiet" size="icon-sm" aria-label={`More actions for ${drop.name}`}>
                            <DotsThreeIcon weight="bold" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" aria-label={drop.name}>
                          <DropdownMenuItem asChild>
                            <a href={LINK_BASE + drop.id} download={drop.name}>
                              <DownloadSimpleIcon weight="bold" />
                              Download
                            </a>
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem variant="danger" onSelect={() => deleteDrop(drop)}>
                            <TrashIcon weight="bold" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </ItemActions>
                  </Item>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <Toaster />
    </div>
  );
}
