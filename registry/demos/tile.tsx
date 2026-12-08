import { Tile, TileDescription, TilePill, TileTitle } from '@/components/ui/tile';

const shapes = 'pointer-events-none absolute inset-0 -z-10 size-full text-(color:--tile-tone)';

export default function TileDemo() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Tile asChild tone="terra" className="min-h-64">
        <a href="https://tasks.fezcode.studio/">
          <svg className={shapes} viewBox="0 0 640 460" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
            <circle cx="560" cy="70" r="150" fill="currentColor" opacity="0.16" />
            <circle cx="90" cy="420" r="110" fill="currentColor" opacity="0.11" />
            <circle
              cx="540"
              cy="90"
              r="118"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="3 14"
              strokeLinecap="round"
              opacity="0.35"
              className="origin-center animate-[spin_40s_linear_infinite] [transform-box:fill-box]"
            />
          </svg>
          <TilePill>tasks.fezcode.studio</TilePill>
          <TileTitle>Urban Tasks</TileTitle>
          <TileDescription>Projects, dashboards and burndown charts for one person's work.</TileDescription>
        </a>
      </Tile>

      <Tile asChild tone="sage" className="min-h-64">
        <a href="https://drops.fezcode.studio/">
          <svg className={shapes} viewBox="0 0 460 460" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
            <circle cx="400" cy="60" r="130" fill="currentColor" opacity="0.16" />
            <circle cx="372" cy="150" r="9" fill="currentColor" opacity="0.45" />
            <rect x="318" y="120" width="18" height="18" rx="5" fill="currentColor" opacity="0.45" />
            <ellipse cx="372" cy="228" rx="84" ry="20" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.3" />
          </svg>
          <TilePill>drops.fezcode.studio</TilePill>
          <TileTitle>Drops</TileTitle>
          <TileDescription>Send a file to your other device. It deletes itself after an hour.</TileDescription>
        </a>
      </Tile>

      <Tile asChild tone="brass" className="min-h-64">
        <a href="https://daybranch.fezcode.studio/">
          <svg className={shapes} viewBox="0 0 640 460" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
            <circle cx="580" cy="40" r="140" fill="currentColor" opacity="0.16" />
            <path d="M300 380 H620" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.22" />
            <path
              d="M340 380 C380 380 380 300 420 300 H520 C560 300 560 380 600 380"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.45"
            />
            <circle cx="460" cy="300" r="8" fill="currentColor" opacity="0.55" />
          </svg>
          <TilePill>daybranch.fezcode.studio</TilePill>
          <TileTitle>Daybranch</TileTitle>
          <TileDescription>Open a branch for a new direction, commit the small steps, merge it when it is done.</TileDescription>
        </a>
      </Tile>

      <Tile asChild tone="indigo" className="min-h-64">
        <a href="https://cogas.fezcode.studio/">
          <svg className={shapes} viewBox="0 0 640 460" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
            <circle cx="560" cy="70" r="140" fill="currentColor" opacity="0.16" />
            <rect x="470" y="250" width="120" height="120" rx="28" fill="currentColor" opacity="0.12" />
            <circle cx="530" cy="310" r="80" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.3" />
          </svg>
          <TilePill>cogas.fezcode.studio</TilePill>
          <TileTitle>Cogas</TileTitle>
          <TileDescription>Game guides written in the Cogas app, published and easy to read.</TileDescription>
        </a>
      </Tile>
    </div>
  );
}
