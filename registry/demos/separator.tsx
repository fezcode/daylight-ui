import { Separator } from '@/components/ui/separator';

export default function SeparatorDemo() {
  return (
    <div className="max-w-sm rounded-card bg-panel p-6">
      <div className="grid gap-1">
        <h3 className="text-[22px] leading-tight">Drops</h3>
        <p className="text-[15px] text-soft">Send a file to your other device. It deletes itself after an hour.</p>
      </div>
      <Separator className="my-5" />
      <div className="flex h-5 items-center gap-4 text-sm">
        <span>Files</span>
        <Separator orientation="vertical" />
        <span>Devices</span>
        <Separator orientation="vertical" />
        <span>Settings</span>
      </div>
    </div>
  );
}
