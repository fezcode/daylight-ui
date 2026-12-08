import { Chip, ChipGroup } from '@/components/ui/chip';
import { Logo, Mark } from '@/components/ui/mark';

export default function MarkDemo() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-tile bg-panel px-6 py-5 shadow-pop">
        <Logo asChild>
          <a href="/" aria-label="Fezcode Studio, home">
            fezcode.studio
          </a>
        </Logo>
        <ChipGroup kind="nav" aria-label="Studio links">
          <Chip asChild>
            <a href="https://apps.fezcode.studio/">Apps</a>
          </Chip>
          <Chip asChild>
            <a href="https://fezcode.com/">fezcodex</a>
          </Chip>
        </ChipGroup>
      </div>
      <div className="flex flex-wrap items-end gap-8">
        <Mark />
        <Mark size={40} />
        <Mark size={64} />
        <Logo markSize={32} className="text-[28px]">
          drops
        </Logo>
      </div>
    </div>
  );
}
