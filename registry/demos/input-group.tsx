import * as React from 'react';
import { CheckIcon, CopyIcon, MagnifyingGlassIcon, XIcon } from '@phosphor-icons/react';

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from '@/components/ui/input-group';

const CODE = '7kq2m';
const LIMIT = 280;

export default function InputGroupDemo() {
  const searchId = React.useId();
  const linkId = React.useId();
  const expiryId = React.useId();
  const noteId = React.useId();
  const [query, setQuery] = React.useState('');
  const [copied, setCopied] = React.useState(false);
  const [note, setNote] = React.useState('');
  const [posted, setPosted] = React.useState('');

  return (
    <div className="grid w-full max-w-sm gap-5">
      <div className="grid gap-2">
        <label htmlFor={searchId} className="text-sm font-semibold">
          Search tasks
        </label>
        <InputGroup>
          <InputGroupAddon>
            <MagnifyingGlassIcon weight="bold" aria-hidden />
          </InputGroupAddon>
          <InputGroupInput
            id={searchId}
            type="search"
            placeholder="Call the plumber"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <InputGroupAddon align="inline-end">
              <InputGroupButton size="icon-xs" aria-label="Clear search" onClick={() => setQuery('')}>
                <XIcon weight="bold" />
              </InputGroupButton>
            </InputGroupAddon>
          )}
        </InputGroup>
      </div>

      <div className="grid gap-2">
        <label htmlFor={linkId} className="text-sm font-semibold">
          Drop link
        </label>
        <InputGroup>
          <InputGroupAddon>
            <InputGroupText>drops.fezcode.studio/d/</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput id={linkId} readOnly value={CODE} />
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              onClick={() => {
                navigator.clipboard?.writeText(`https://drops.fezcode.studio/d/${CODE}`)?.catch(() => {});
                setCopied(true);
              }}
            >
              {copied ? <CheckIcon weight="bold" /> : <CopyIcon weight="bold" />}
              {copied ? 'Copied' : 'Copy'}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </div>

      <div className="grid gap-2">
        <label htmlFor={expiryId} className="text-sm font-semibold">
          Expires after
        </label>
        <InputGroup>
          <InputGroupInput id={expiryId} type="number" inputMode="numeric" min={1} max={30} defaultValue={7} />
          <InputGroupAddon align="inline-end">
            <InputGroupText>days</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </div>

      <form
        className="grid gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          setPosted(note.trim());
          setNote('');
        }}
      >
        <label htmlFor={noteId} className="text-sm font-semibold">
          Note on this branch
        </label>
        <InputGroup>
          <InputGroupTextarea
            id={noteId}
            placeholder="What changed, and what should the next person know?"
            maxLength={LIMIT}
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
          <InputGroupAddon align="block-end">
            <InputGroupText>
              {note.length}/{LIMIT}
            </InputGroupText>
            <InputGroupButton type="submit" variant="ink" size="sm" className="ml-auto" disabled={!note.trim()}>
              Post note
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <p role="status" className="text-sm font-medium text-accent-ink">
          {posted && 'Note posted to the branch.'}
        </p>
      </form>
    </div>
  );
}
