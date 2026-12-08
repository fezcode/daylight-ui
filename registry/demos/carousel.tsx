import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Tile, TileDescription, TilePill, TileTitle, type TileTone } from '@/components/ui/tile';

const APPS: { tone: TileTone; pill: string; title: string; description: string }[] = [
  {
    tone: 'terra',
    pill: 'tasks.fezcode.studio',
    title: 'Urban Tasks',
    description: "Projects, dashboards and burndown charts for one person's work.",
  },
  {
    tone: 'sage',
    pill: 'drops.fezcode.studio',
    title: 'Drops',
    description: 'Send a file to your other device. It deletes itself after an hour.',
  },
  {
    tone: 'brass',
    pill: 'daybranch.fezcode.studio',
    title: 'Daybranch',
    description: 'Open a branch for a new direction, commit the small steps, merge it when it is done.',
  },
  {
    tone: 'indigo',
    pill: 'cogas.fezcode.studio',
    title: 'Cogas',
    description: 'Game guides written in the Cogas app, published and easy to read.',
  },
];

const shapes = 'pointer-events-none absolute inset-0 -z-10 size-full text-(color:--tile-tone)';

export default function CarouselDemo() {
  return (
    <Carousel aria-label="Studio apps" opts={{ align: 'start' }} className="w-full max-w-lg">
      <CarouselContent>
        {APPS.map((app) => (
          <CarouselItem key={app.title}>
            <Tile tone={app.tone} className="min-h-64">
              <svg className={shapes} viewBox="0 0 640 460" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
                <circle cx="560" cy="70" r="150" fill="currentColor" opacity="0.16" />
                <circle cx="90" cy="420" r="110" fill="currentColor" opacity="0.11" />
                <rect x="440" y="260" width="120" height="120" rx="30" fill="currentColor" opacity="0.1" />
              </svg>
              <TilePill>{app.pill}</TilePill>
              <TileTitle>{app.title}</TileTitle>
              <TileDescription>{app.description}</TileDescription>
            </Tile>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="mt-4 flex items-center justify-between gap-4">
        <CarouselDots />
        <div className="flex gap-2">
          <CarouselPrevious className="static" />
          <CarouselNext className="static" />
        </div>
      </div>
    </Carousel>
  );
}
