import { Button } from '@/components/ui/button';
import { Toaster, toast } from '@/components/ui/toast';

export default function ToastDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        onClick={() =>
          toast('Task completed', {
            description: 'Water the plants moved to Done.',
            action: { label: 'Undo', onClick: () => toast('Task restored') },
          })
        }
      >
        Complete task
      </Button>
      <Button
        variant="quiet"
        onClick={() => toast.success('Drop sent', { description: 'photos-march.zip is on its way to your phone.' })}
      >
        Send drop
      </Button>
      <Button
        variant="quiet"
        onClick={() => toast.error("Couldn't sync", { description: "You're offline. We'll try again when you're back." })}
      >
        Sync now
      </Button>
      {/* In an app, render one Toaster near the root. */}
      <Toaster />
    </div>
  );
}
