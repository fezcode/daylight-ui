import * as React from 'react';

import { Switch } from '@/components/ui/switch';

export default function SwitchDemo() {
  const [on, setOn] = React.useState(true);
  return (
    <div className="flex flex-col gap-5">
      <label className="flex items-center justify-between gap-6 rounded-card bg-panel p-5">
        <span>
          <span className="block font-semibold">Daily digest</span>
          <span className="block text-sm text-soft">{on ? 'Sent every morning at 8.' : 'Off.'}</span>
        </span>
        <Switch checked={on} onCheckedChange={setOn} aria-label="Daily digest" />
      </label>
      <div className="flex items-center gap-6" data-accent="terra">
        <Switch defaultChecked aria-label="Terracotta accent" />
        <Switch disabled aria-label="Disabled" />
      </div>
    </div>
  );
}
