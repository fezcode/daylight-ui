import * as React from 'react';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function InputDemo() {
  const id = React.useId();
  return (
    <div className="grid w-full max-w-sm gap-5">
      <div className="grid gap-2">
        <Label htmlFor={`${id}-title`}>Task title</Label>
        <Input id={`${id}-title`} placeholder="Water the basil" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`${id}-email`}>Share with</Label>
        <Input
          id={`${id}-email`}
          type="email"
          defaultValue="sam@"
          aria-invalid
          aria-describedby={`${id}-email-error`}
        />
        <p id={`${id}-email-error`} className="text-sm font-medium text-danger-ink">
          Enter a full email address.
        </p>
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`${id}-file`}>Attach a file</Label>
        <Input id={`${id}-file`} type="file" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`${id}-workspace`}>Workspace</Label>
        <Input id={`${id}-workspace`} defaultValue="Studio" disabled />
      </div>
    </div>
  );
}
