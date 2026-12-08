import * as React from 'react';

import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';

export default function SpinnerDemo() {
  const [saving, setSaving] = React.useState(false);

  React.useEffect(() => {
    if (!saving) return undefined;
    const timer = window.setTimeout(() => setSaving(false), 2000);
    return () => window.clearTimeout(timer);
  }, [saving]);

  return (
    <div className="grid w-full max-w-md gap-5">
      <div className="flex flex-col items-center gap-4 rounded-card bg-panel px-6 py-10 text-center">
        <Spinner size="lg" className="text-accent" />
        <p className="text-[15px] text-soft">Fetching your drops</p>
      </div>

      <div className="flex items-center gap-2.5 text-[15px] text-soft">
        <Spinner label="Checking for updates" />
        <span aria-hidden="true">Checking for updates</span>
      </div>

      <div className="flex items-center gap-3">
        <Button disabled={saving} onClick={() => setSaving(true)}>
          {saving ? (
            <>
              <Spinner size="sm" decorative />
              Saving
            </>
          ) : (
            'Save changes'
          )}
        </Button>
        <Button variant="quiet" disabled={saving}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
