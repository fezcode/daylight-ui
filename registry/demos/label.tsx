import * as React from 'react';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

export default function LabelDemo() {
  const id = React.useId();
  return (
    <div className="grid w-full max-w-sm gap-5">
      <div className="grid gap-2">
        <Label htmlFor={`${id}-name`}>Display name</Label>
        <Input id={`${id}-name`} placeholder="How others see you" />
      </div>
      <div className="flex items-center justify-between gap-6 rounded-card bg-panel p-5">
        <Label htmlFor={`${id}-digest`}>Daily digest</Label>
        <Switch id={`${id}-digest`} defaultChecked />
      </div>
    </div>
  );
}
