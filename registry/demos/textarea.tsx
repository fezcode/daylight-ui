import * as React from 'react';

import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const LIMIT = 200;

export default function TextareaDemo() {
  const id = React.useId();
  const [note, setNote] = React.useState('');
  return (
    <div className="grid w-full max-w-md gap-5">
      <div className="grid gap-2">
        <Label htmlFor={`${id}-note`}>Note for the drop</Label>
        <Textarea
          id={`${id}-note`}
          placeholder="Add a line for whoever opens it"
          maxLength={LIMIT}
          value={note}
          onChange={(event) => setNote(event.target.value)}
          aria-describedby={`${id}-hint`}
        />
        <p id={`${id}-hint`} className="text-sm text-soft">
          {LIMIT - note.length} characters left
        </p>
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`${id}-archived`}>Archived note</Label>
        <Textarea
          id={`${id}-archived`}
          defaultValue="Shared with the whole team on Monday. Edits are closed."
          disabled
        />
      </div>
    </div>
  );
}
