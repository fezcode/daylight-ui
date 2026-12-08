import { ArrowRightIcon, ListIcon } from '@phosphor-icons/react';

import { Arrive } from '@/components/ui/arrive';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Chip, ChipGroup } from '@/components/ui/chip';
import { Flow } from '@/components/ui/flow';
import { Logo } from '@/components/ui/mark';
import { Marquee, Strip } from '@/components/ui/marquee';
import { Shapes } from '@/components/ui/shapes';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Tile, TileDescription, TilePill, TileTitle } from '@/components/ui/tile';
import { Window, WindowDots, WindowRow, WindowRows, WindowTag } from '@/components/ui/window';

/*
 * The fezcode.studio landing page: a header that folds into a sheet on phones,
 * a Flow hero, one tile per app, three short steps, the dark strip that sends
 * people to fezcode.com, and a footer. One Flow surface on the page.
 */

const NAV = [
  { label: 'Apps', href: '#apps' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'fezcode.com', href: 'https://fezcode.com/' },
];

const STEPS = [
  {
    title: 'Open an app',
    body: 'Each app does one job and runs in any browser. There is nothing to install.',
  },
  {
    title: 'Sign in once',
    body: 'One account works across Urban Tasks, Drops, Daybranch and Cogas. Accounts are by invitation.',
  },
  {
    title: 'Get on with your day',
    body: 'No ads, no tracking, no feeds. Your tasks, files and notes stay yours.',
  },
];

const ELSEWHERE = ['Desktop apps', 'Terminal tools', 'Games', 'Libraries', 'Writing', 'Experiments'];

function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-5 sm:px-6 lg:px-8">
      <Logo asChild>
        <a href="/" aria-label="Fezcode Studio, home">
          fezcode.studio
        </a>
      </Logo>
      <div className="ml-auto flex items-center gap-2">
        <ChipGroup kind="nav" aria-label="Main" className="hidden md:flex">
          {NAV.map((link) => (
            <Chip key={link.href} asChild>
              <a href={link.href}>{link.label}</a>
            </Chip>
          ))}
        </ChipGroup>
        <Button asChild size="sm">
          <a href="/sign-in">Sign in</a>
        </Button>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="quiet" size="icon-sm" className="md:hidden" aria-label="Open menu">
              <ListIcon weight="bold" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
              <SheetDescription>Apps, pricing and everything else fezcode makes.</SheetDescription>
            </SheetHeader>
            <nav aria-label="Main" className="flex flex-col gap-2">
              {NAV.map((link) => (
                <SheetClose key={link.href} asChild>
                  <Button asChild variant="quiet" className="justify-start">
                    <a href={link.href}>{link.label}</a>
                  </Button>
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

function TasksPreview() {
  const rows = [
    { what: 'Renew the domain', when: 'Mon', done: true },
    { what: 'Write the landing page copy', when: 'Today', done: false },
    { what: 'Ship the mobile build', when: 'Fri', done: false },
  ];
  return (
    <Window aria-hidden="true" className="mt-auto w-full max-w-md self-end">
      <WindowDots />
      <WindowRows>
        {rows.map((row) => (
          <WindowRow key={row.what}>
            <span
              className={
                row.done
                  ? 'size-4 shrink-0 rounded-[5px] bg-terra'
                  : 'size-4 shrink-0 rounded-[5px] shadow-[inset_0_0_0_1.5px_var(--line)]'
              }
            />
            <span className={row.done ? 'min-w-0 truncate text-soft line-through' : 'min-w-0 truncate'}>
              {row.what}
            </span>
            <WindowTag>{row.when}</WindowTag>
          </WindowRow>
        ))}
      </WindowRows>
    </Window>
  );
}

function DropsPreview() {
  return (
    <Window aria-hidden="true" className="mt-auto w-full max-w-sm self-end">
      <WindowRows className="pt-4">
        <div className="rounded-control py-4 text-center text-sm text-soft shadow-[inset_0_0_0_1.5px_var(--line)]">
          Put files here
        </div>
        <WindowRow>
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <span className="truncate">IMG_4471.HEIC</span>
            <span className="h-1.5 w-full overflow-hidden rounded-full bg-sage-tint">
              <span className="block h-full w-3/4 rounded-full bg-sage" />
            </span>
          </div>
          <WindowTag>52 min</WindowTag>
        </WindowRow>
      </WindowRows>
    </Window>
  );
}

export default function LandingBlock() {
  return (
    <div className="min-h-svh overflow-x-clip bg-paper text-ink">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 pb-16 sm:gap-20 sm:px-6 lg:px-8">
        <Flow palette="hero" className="rounded-tile px-6 py-16 sm:px-12 sm:py-24 lg:px-16 lg:py-28">
          <Shapes kind="orbit" className="text-terra" />
          <div className="flex max-w-3xl flex-col items-start gap-6">
            <h1 className="font-display text-[length:clamp(44px,7.5vw,96px)] leading-[0.95] font-bold tracking-display text-balance">
              Small apps, made with care.
            </h1>
            <p className="max-w-[46ch] text-lg text-ink/80 sm:text-xl">
              A task manager, a file drop, a history of your days and a home for game guides, made by one person.
              Open one and get on with your day.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href="#apps">
                  See the apps
                  <ArrowRightIcon weight="bold" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild size="lg" variant="light">
                <a href="https://fezcode.com/">Visit fezcode.com</a>
              </Button>
            </div>
          </div>
        </Flow>

        <section id="apps" aria-labelledby="apps-title" className="flex flex-col gap-6">
          <Arrive className="flex flex-col gap-2">
            <h2 id="apps-title" className="font-display text-[length:clamp(30px,4vw,44px)] leading-tight font-bold tracking-display">
              The apps
            </h2>
            <p className="max-w-[52ch] text-soft">Four small web apps, each in its own colour and each doing one job.</p>
          </Arrive>

          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-5">
            <Arrive className="flex lg:col-span-3">
              <Tile tone="terra" asChild className="min-h-[380px] w-full">
                <a href="https://tasks.fezcode.studio/">
                  <Shapes kind="orbit" />
                  <TilePill>tasks.fezcode.studio</TilePill>
                  <TileTitle>Urban Tasks</TileTitle>
                  <TileDescription>Projects, dashboards and burndown charts for one person&apos;s work.</TileDescription>
                  <TasksPreview />
                </a>
              </Tile>
            </Arrive>

            <Arrive delay={120} className="flex lg:col-span-2">
              <Tile tone="sage" asChild className="min-h-[380px] w-full">
                <a href="https://drops.fezcode.studio/">
                  <Shapes kind="drops" />
                  <TilePill>drops.fezcode.studio</TilePill>
                  <TileTitle>Drops</TileTitle>
                  <TileDescription>Send a file to your other device. It deletes itself after an hour.</TileDescription>
                  <DropsPreview />
                </a>
              </Tile>
            </Arrive>

            <Arrive className="flex lg:col-span-2">
              <Tile tone="brass" asChild className="min-h-[300px] w-full">
                <a href="https://daybranch.fezcode.studio/">
                  <Shapes kind="branch" />
                  <TilePill>daybranch.fezcode.studio</TilePill>
                  <TileTitle>Daybranch</TileTitle>
                  <TileDescription>
                    Life is the main branch. Open a branch for a new direction, commit the small steps, merge it when
                    it is done.
                  </TileDescription>
                </a>
              </Tile>
            </Arrive>

            <Arrive delay={120} className="flex lg:col-span-3">
              <Tile tone="indigo" asChild className="min-h-[300px] w-full">
                <a href="https://cogas.fezcode.studio/">
                  <Shapes kind="blobs" />
                  <TilePill>cogas.fezcode.studio</TilePill>
                  <TileTitle>Cogas</TileTitle>
                  <TileDescription>
                    Game guides written in the Cogas desktop app, published with an outline, an index and search.
                  </TileDescription>
                </a>
              </Tile>
            </Arrive>
          </div>
        </section>

        <section aria-labelledby="how-title" className="flex flex-col gap-6">
          <Arrive>
            <h2 id="how-title" className="font-display text-[length:clamp(30px,4vw,44px)] leading-tight font-bold tracking-display">
              How it works
            </h2>
          </Arrive>
          <ol className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex">
                <Arrive delay={i * 120} className="flex w-full">
                  <Card className="w-full">
                    <CardHeader>
                      <Badge className="mb-2">Step {i + 1}</Badge>
                      <CardTitle>{step.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{step.body}</CardDescription>
                    </CardContent>
                  </Card>
                </Arrive>
              </li>
            ))}
          </ol>
        </section>

        <Arrive>
          <section aria-label="Everything else">
            <Strip>
              <Marquee items={ELSEWHERE} />
              <Button asChild variant="light">
                <a href="https://fezcode.com/">Go to fezcode.com</a>
              </Button>
            </Strip>
          </section>
        </Arrive>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="text-sm text-soft">Made by fezcode</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Button asChild variant="link" size="sm">
              <a href="https://fezcode.com/">fezcode.com</a>
            </Button>
            <Button asChild variant="link" size="sm">
              <a href="https://github.com/fezcode">GitHub</a>
            </Button>
            <Button asChild variant="link" size="sm">
              <a href="/privacy">Privacy</a>
            </Button>
          </nav>
        </div>
      </footer>
    </div>
  );
}
