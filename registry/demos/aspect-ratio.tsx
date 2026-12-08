import { AspectRatio } from '@/components/ui/aspect-ratio';

// A small abstract thumbnail as an inline SVG, so the demo needs no network.
const thumbnail = `data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'>" +
    "<rect width='120' height='120' fill='#dcebe1'/>" +
    "<circle cx='44' cy='52' r='30' fill='#3f7a5c' opacity='0.85'/>" +
    "<rect x='58' y='58' width='42' height='42' rx='14' fill='#e3b65b'/>" +
    '</svg>',
)}`;

export default function AspectRatioDemo() {
  return (
    <div className="grid w-full max-w-lg gap-4">
      <figure className="grid gap-3">
        <AspectRatio
          ratio={16 / 9}
          className="bg-brass-tint bg-[radial-gradient(120%_90%_at_15%_10%,var(--paper),transparent_60%),radial-gradient(90%_80%_at_90%_30%,var(--terra-tint),transparent_65%),radial-gradient(80%_90%_at_55%_100%,var(--brass),transparent_60%)]"
        >
          <div className="flex size-full items-end p-6">
            <p className="font-display text-[28px] leading-none font-bold tracking-display text-brass-ink">
              Every day has a history
            </p>
          </div>
        </AspectRatio>
        <figcaption className="text-sm text-soft">The Daybranch cover at 16:9, on any screen width.</figcaption>
      </figure>
      <div className="flex items-center gap-4 rounded-card bg-panel p-3 shadow-pop">
        <div className="w-20 shrink-0">
          <AspectRatio ratio={1}>
            <img src={thumbnail} alt="Green circle and yellow square" className="size-full object-cover" />
          </AspectRatio>
        </div>
        <div className="grid min-w-0 gap-0.5">
          <p className="truncate text-[15px] font-semibold">Floor plan.png</p>
          <p className="text-sm text-soft">1.6 MB, dropped from your phone</p>
        </div>
      </div>
    </div>
  );
}
