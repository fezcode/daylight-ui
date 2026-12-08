import * as React from 'react';
import { FileImageIcon, FilePdfIcon, FileTextIcon, FileZipIcon, FolderSimpleIcon } from '@phosphor-icons/react';

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { cn } from '@/lib/utils';

type DropFile = { name: string; size: string; when: string; kind: 'image' | 'pdf' | 'text' | 'zip' };

const folders: { name: string; files: DropFile[] }[] = [
  {
    name: 'From my phone',
    files: [
      { name: 'Receipt, hardware store.jpg', size: '2.4 MB', when: 'Today, 09:12', kind: 'image' },
      { name: 'Whiteboard after standup.jpg', size: '3.1 MB', when: 'Today, 10:40', kind: 'image' },
      { name: 'Voice memo notes.txt', size: '4 KB', when: 'Yesterday', kind: 'text' },
    ],
  },
  {
    name: 'Work laptop',
    files: [
      { name: 'Quarterly plan.pdf', size: '880 KB', when: 'Monday', kind: 'pdf' },
      { name: 'Site photos.zip', size: '148 MB', when: 'Monday', kind: 'zip' },
    ],
  },
  {
    name: 'Shared with Ayşe',
    files: [{ name: 'Flat contract, signed.pdf', size: '1.2 MB', when: '2 December', kind: 'pdf' }],
  },
];

const icons = { image: FileImageIcon, pdf: FilePdfIcon, text: FileTextIcon, zip: FileZipIcon };

export default function ResizableDemo() {
  const [open, setOpen] = React.useState(folders[0].name);
  const folder = folders.find((f) => f.name === open) ?? folders[0];

  return (
    <div data-accent="sage" className="h-[400px] w-full max-w-3xl overflow-hidden rounded-card bg-panel shadow-pop">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel id="folders" defaultSize="34" minSize="22" maxSize="55">
          <div className="flex h-full flex-col gap-1 overflow-y-auto bg-sunken p-3">
            <p className="px-3 pt-2 pb-1.5 text-[14px] text-soft">Folders</p>
            {folders.map((f) => (
              <button
                key={f.name}
                type="button"
                aria-pressed={f.name === open}
                onClick={() => setOpen(f.name)}
                className={cn(
                  'flex h-11 w-full cursor-pointer items-center gap-3 rounded-full px-3 text-left text-[15px] font-medium',
                  'transition-colors duration-200 ease-day hover:bg-wash',
                  'aria-pressed:bg-accent-tint aria-pressed:text-accent-ink',
                )}
              >
                <FolderSimpleIcon weight="bold" aria-hidden="true" className="size-5 shrink-0" />
                <span className="truncate">{f.name}</span>
              </button>
            ))}
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize folders" />
        <ResizablePanel id="files" minSize="35">
          <div className="flex h-full flex-col overflow-y-auto p-5">
            <h2 className="text-[22px] leading-tight">{folder.name}</h2>
            <p className="mt-1 text-sm text-soft">
              {folder.files.length} {folder.files.length === 1 ? 'file' : 'files'}
            </p>
            <ul className="mt-4 grid gap-1">
              {folder.files.map((file) => {
                const Icon = icons[file.kind];
                return (
                  <li key={file.name} className="flex items-center gap-3 rounded-control px-3 py-2.5 hover:bg-wash">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-small bg-sage-tint text-sage-ink">
                      <Icon weight="bold" aria-hidden="true" className="size-[18px]" />
                    </span>
                    <span className="grid min-w-0 flex-1 gap-0.5">
                      <span className="truncate text-[15px] font-medium">{file.name}</span>
                      <span className="text-[13px] text-soft">
                        {file.size}, {file.when}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
