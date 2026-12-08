import * as React from 'react';
import {
  ArrowLeftIcon,
  BookOpenIcon,
  CaretRightIcon,
  DropIcon,
  GitBranchIcon,
  GlobeIcon,
  HouseIcon,
  ListChecksIcon,
  ListIcon,
  MagnifyingGlassIcon,
} from '@phosphor-icons/react';

import { Arrive } from '@/components/ui/arrive';
import { Button } from '@/components/ui/button';
import { Chip, ChipGroup } from '@/components/ui/chip';
import { Flow } from '@/components/ui/flow';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '@/components/ui/item';
import { Logo } from '@/components/ui/mark';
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

/*
 * A 404 page: a Flow ink surface with slow abstract shapes, a big "Page not
 * found", a search that narrows the suggested pages as you type, and buttons
 * back home. The only Flow surface on the page.
 */

const NAV = [
  { label: 'Apps', href: '/#apps' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'fezcode.com', href: 'https://fezcode.com/' },
];

type Destination = {
  title: string;
  description: string;
  href: string;
  keywords: string;
  accent?: 'terra' | 'sage' | 'brass' | 'indigo';
  icon: React.ReactNode;
};

const DESTINATIONS: Destination[] = [
  {
    title: 'Urban Tasks',
    description: 'Projects, dashboards and burndown charts.',
    href: 'https://tasks.fezcode.studio/',
    keywords: 'tasks todo projects',
    accent: 'terra',
    icon: <ListChecksIcon aria-hidden="true" />,
  },
  {
    title: 'Drops',
    description: 'Send a file to your other device.',
    href: 'https://drops.fezcode.studio/',
    keywords: 'files upload share',
    accent: 'sage',
    icon: <DropIcon aria-hidden="true" />,
  },
  {
    title: 'Daybranch',
    description: 'Version control for everyday life.',
    href: 'https://daybranch.fezcode.studio/',
    keywords: 'journal habits history branch',
    accent: 'brass',
    icon: <GitBranchIcon aria-hidden="true" />,
  },
  {
    title: 'Cogas guides',
    description: 'Game guides, with an outline and an index.',
    href: 'https://cogas.fezcode.studio/',
    keywords: 'games guides walkthrough',
    accent: 'indigo',
    icon: <BookOpenIcon aria-hidden="true" />,
  },
  {
    title: 'fezcode.com',
    description: 'Desktop apps, terminal tools, games and writing.',
    href: 'https://fezcode.com/',
    keywords: 'blog writing desktop terminal tools',
    icon: <GlobeIcon aria-hidden="true" />,
  },
];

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

export default function NotFoundBlock() {
  const [query, setQuery] = React.useState('');
  const needle = query.trim().toLowerCase();
  const matches = needle
    ? DESTINATIONS.filter((d) => `${d.title} ${d.description} ${d.keywords}`.toLowerCase().includes(needle))
    : DESTINATIONS;

  let status = '';
  if (needle) {
    status =
      matches.length === 0
        ? `Nothing matches “${query.trim()}”. Try another word or go to the home page.`
        : `${matches.length} ${matches.length === 1 ? 'page matches' : 'pages match'} “${query.trim()}”.`;
  }

  return (
    <div className="min-h-svh overflow-x-clip bg-paper text-ink">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 pb-16 sm:gap-16 sm:px-6 lg:px-8">
        <Flow
          palette="ink"
          className="rounded-tile px-6 py-14 text-on-ink sm:px-12 sm:py-20 lg:px-16 lg:py-24"
        >
          <Shapes kind="blobs" className="text-brass" />
          <div className="flex max-w-2xl flex-col items-start gap-6">
            <p className="text-[15px] font-semibold text-on-ink/75">Error 404</p>
            <h1 className="font-display text-[length:clamp(48px,9vw,120px)] leading-[0.92] font-bold tracking-display text-balance">
              Page not found
            </h1>
            <p className="max-w-[44ch] text-lg text-on-ink/80">
              The page may have moved, or the link has a typo. Search for what you need or head back.
            </p>
            <form
              role="search"
              aria-label="Search fezcode.studio"
              className="w-full max-w-md"
              onSubmit={(event) => event.preventDefault()}
            >
              <InputGroup>
                <InputGroupAddon>
                  <MagnifyingGlassIcon aria-hidden="true" />
                </InputGroupAddon>
                <InputGroupInput
                  type="search"
                  aria-label="Search pages"
                  aria-controls="not-found-suggestions"
                  placeholder="Search apps and pages"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </InputGroup>
            </form>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="light">
                <a href="/">
                  <HouseIcon weight="bold" aria-hidden="true" />
                  Go to the home page
                </a>
              </Button>
              <Button
                variant="quiet"
                className="bg-on-ink/12 text-on-ink hover:bg-on-ink/20"
                onClick={() => window.history.back()}
              >
                <ArrowLeftIcon weight="bold" aria-hidden="true" />
                Go back
              </Button>
            </div>
          </div>
        </Flow>

        <section aria-labelledby="suggestions-title" className="flex flex-col gap-5">
          <Arrive className="flex flex-col gap-2">
            <h2
              id="suggestions-title"
              className="font-display text-[length:clamp(26px,3.4vw,36px)] leading-tight font-bold tracking-display"
            >
              Suggested pages
            </h2>
            <p role="status" className="min-h-[1.55em] text-[15px] text-soft">
              {status}
            </p>
          </Arrive>
          <Arrive>
            <ul id="not-found-suggestions" className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-2">
              {matches.map((d) => (
                <li key={d.href} className="flex">
                  <Item asChild variant="outline">
                    <a href={d.href}>
                      <ItemMedia
                        variant="icon"
                        data-accent={d.accent}
                        className={d.accent ? undefined : 'bg-wash text-ink'}
                      >
                        {d.icon}
                      </ItemMedia>
                      <ItemContent>
                        <ItemTitle>{d.title}</ItemTitle>
                        <ItemDescription>{d.description}</ItemDescription>
                      </ItemContent>
                      <ItemActions>
                        <CaretRightIcon weight="bold" aria-hidden="true" className="size-4 text-soft" />
                      </ItemActions>
                    </a>
                  </Item>
                </li>
              ))}
            </ul>
          </Arrive>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="text-sm text-soft">Made by fezcode</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Button asChild variant="link" size="sm">
              <a href="mailto:hello@fezcode.studio">Report a broken link</a>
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
