import * as React from 'react';
import { CheckIcon, ListIcon, MinusIcon } from '@phosphor-icons/react';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Arrive } from '@/components/ui/arrive';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Chip, ChipGroup } from '@/components/ui/chip';
import { Flow } from '@/components/ui/flow';
import { Logo } from '@/components/ui/mark';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { cn } from '@/lib/utils';

/*
 * A pricing page: header, a title with a monthly/yearly switch, three plans
 * (the recommended one in the accent tint with a badge), a comparison table,
 * questions in an accordion and a closing band on a Flow surface.
 */

type Billing = 'monthly' | 'yearly';

const NAV = [
  { label: 'Apps', href: '/#apps', current: false },
  { label: 'Pricing', href: '/pricing', current: true },
  { label: 'fezcode.com', href: 'https://fezcode.com/', current: false },
];

const PLANS = [
  {
    name: 'Free',
    blurb: 'Urban Tasks and Drops for one person.',
    price: { monthly: '$0', yearly: '$0' },
    action: 'Start for free',
    href: '/sign-up',
    recommended: false,
    features: ['Urban Tasks with 3 projects', 'Drops up to 500 MB at a time', 'Works on every device'],
  },
  {
    name: 'Studio',
    blurb: 'Every app, with room to grow.',
    price: { monthly: '$4', yearly: '$40' },
    action: 'Choose Studio',
    href: '/sign-up?plan=studio',
    recommended: true,
    features: [
      'Unlimited projects and dashboards',
      'Drops up to 5 GB at a time',
      'Daybranch with unlimited branches',
      'Publish guides on Cogas',
      'Email help within a day',
    ],
  },
  {
    name: 'Team',
    blurb: 'For a household or a small team.',
    price: { monthly: '$12', yearly: '$120' },
    action: 'Choose Team',
    href: '/sign-up?plan=team',
    recommended: false,
    features: ['Everything in Studio', 'Up to 6 people', 'Shared projects and drops', '20 GB of shared space'],
  },
];

type Cell = boolean | string;

const COMPARISON: { feature: string; values: [Cell, Cell, Cell] }[] = [
  { feature: 'Urban Tasks projects', values: ['3', 'Unlimited', 'Unlimited'] },
  { feature: 'Drops size at a time', values: ['500 MB', '5 GB', '20 GB shared'] },
  { feature: 'Daybranch', values: [false, true, true] },
  { feature: 'Publish guides on Cogas', values: [false, true, true] },
  { feature: 'Shared projects', values: [false, false, true] },
  { feature: 'Email help', values: [false, true, true] },
];

const FAQ = [
  {
    q: 'Can I switch plans later?',
    a: 'Yes. Change plans from your account page at any time. Upgrades start right away; downgrades start at the end of the period you paid for.',
  },
  {
    q: 'What happens to my data if I stop paying?',
    a: 'Your account moves to the free plan. Nothing is deleted: projects over the limit become read-only until you remove some or upgrade again.',
  },
  {
    q: 'Do you offer refunds?',
    a: 'If a plan is not for you, write within 14 days of paying and you get the whole amount back.',
  },
  {
    q: 'Why are accounts by invitation?',
    a: 'The apps are made and run by one person. Invitations keep them small, quiet and fast. Ask for one by email.',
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
              <a href={link.href} aria-current={link.current ? 'page' : undefined}>
                {link.label}
              </a>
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
                  <Button asChild variant="quiet" className="justify-start aria-[current=page]:bg-accent-tint">
                    <a href={link.href} aria-current={link.current ? 'page' : undefined}>
                      {link.label}
                    </a>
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

function ComparisonCell({ value }: { value: Cell }) {
  if (typeof value === 'string') return <>{value}</>;
  return value ? (
    <>
      <CheckIcon weight="bold" aria-hidden="true" className="size-4 text-accent" />
      <span className="sr-only">Included</span>
    </>
  ) : (
    <>
      <MinusIcon weight="bold" aria-hidden="true" className="size-4 text-soft" />
      <span className="sr-only">Not included</span>
    </>
  );
}

export default function PricingBlock() {
  const [billing, setBilling] = React.useState<Billing>('monthly');
  const period = billing === 'monthly' ? 'per month' : 'per year';

  return (
    <div className="min-h-svh overflow-x-clip bg-paper text-ink">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 pb-16 sm:gap-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 pt-6 sm:pt-10">
          <div className="flex flex-col items-center gap-5 text-center">
            <h1 className="font-display text-[length:clamp(40px,6.5vw,80px)] leading-[0.95] font-bold tracking-display text-balance">
              Simple prices for small apps
            </h1>
            <p className="max-w-[48ch] text-lg text-soft">
              Start free. Pay only if you want every app and more room. No ads, ever.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <ToggleGroup
                type="single"
                value={billing}
                onValueChange={(value) => {
                  if (value === 'monthly' || value === 'yearly') setBilling(value);
                }}
                aria-label="Billing period"
              >
                <ToggleGroupItem value="monthly">Monthly</ToggleGroupItem>
                <ToggleGroupItem value="yearly">Yearly</ToggleGroupItem>
              </ToggleGroup>
              <Badge variant="brass">Two months free yearly</Badge>
            </div>
          </div>

          <section aria-labelledby="plans-title">
            <h2 id="plans-title" className="sr-only">
              Plans
            </h2>
            <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3 md:gap-5">
              {PLANS.map((plan, i) => (
                <li key={plan.name} className="flex h-full">
                  <Arrive delay={i * 120} className="flex w-full">
                    <Card
                      className={cn(
                        'w-full gap-6 py-7',
                        plan.recommended && 'rounded-tile bg-accent-tint shadow-none',
                      )}
                    >
                      <CardHeader>
                        <CardTitle>{plan.name}</CardTitle>
                        <CardDescription className={cn(plan.recommended && 'text-accent-ink')}>
                          {plan.blurb}
                        </CardDescription>
                        {plan.recommended && (
                          <CardAction>
                            <Badge variant="light">Recommended</Badge>
                          </CardAction>
                        )}
                      </CardHeader>
                      <CardContent className="flex flex-col gap-6">
                        <p className="flex items-baseline gap-2" aria-live="polite">
                          <span className="font-display text-5xl leading-none font-bold tracking-display">
                            {plan.price[billing]}
                          </span>
                          <span className="text-[15px] text-soft">{period}</span>
                        </p>
                        <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[15px]">
                          {plan.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-2.5">
                              <CheckIcon
                                weight="bold"
                                aria-hidden="true"
                                className={cn(
                                  'mt-[3px] size-4 shrink-0',
                                  plan.recommended ? 'text-accent-ink' : 'text-accent',
                                )}
                              />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                      <CardFooter className="mt-auto">
                        <Button asChild variant={plan.recommended ? 'ink' : 'outline'} className="w-full">
                          <a href={plan.href}>{plan.action}</a>
                        </Button>
                      </CardFooter>
                    </Card>
                  </Arrive>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section aria-labelledby="compare-title" className="flex min-w-0 flex-col gap-6">
          <Arrive>
            <h2 id="compare-title" className="font-display text-[length:clamp(28px,3.6vw,40px)] leading-tight font-bold tracking-display">
              Compare plans
            </h2>
          </Arrive>
          <Arrive className="min-w-0">
            <Table>
              <TableCaption>Prices are in US dollars and include tax where it applies.</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead scope="col">Feature</TableHead>
                  {PLANS.map((plan) => (
                    <TableHead key={plan.name} scope="col">
                      {plan.name}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {COMPARISON.map((row) => (
                  <TableRow key={row.feature}>
                    <TableHead scope="row" className="font-semibold text-ink">
                      {row.feature}
                    </TableHead>
                    {row.values.map((value, i) => (
                      <TableCell key={PLANS[i]?.name ?? i} className="whitespace-nowrap">
                        <ComparisonCell value={value} />
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Arrive>
        </section>

        <section aria-labelledby="faq-title" className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_2fr] lg:gap-12">
          <Arrive className="flex flex-col gap-2">
            <h2 id="faq-title" className="font-display text-[length:clamp(28px,3.6vw,40px)] leading-tight font-bold tracking-display">
              Questions
            </h2>
            <p className="text-soft">
              Something else? Write to{' '}
              <a href="mailto:hello@fezcode.studio" className="font-semibold text-ink underline underline-offset-4">
                hello@fezcode.studio
              </a>
              .
            </p>
          </Arrive>
          <Arrive>
            <Accordion type="single" collapsible>
              {FAQ.map((item, i) => (
                <AccordionItem key={item.q} value={`faq-${i}`}>
                  <AccordionTrigger>{item.q}</AccordionTrigger>
                  <AccordionContent>{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Arrive>
        </section>

        <Arrive>
          <Flow palette="sage" className="rounded-tile px-6 py-12 sm:px-12 sm:py-16">
            <section aria-labelledby="cta-title" className="flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-col gap-2">
                <h2 id="cta-title" className="font-display text-[length:clamp(28px,4vw,48px)] leading-tight font-bold tracking-display">
                  Try every app for a month
                </h2>
                <p className="max-w-[44ch] text-ink/80">Studio is free for the first 30 days. Cancel with one click.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href="/sign-up?plan=studio&trial=1">Start the free month</a>
                </Button>
                <Button asChild size="lg" variant="light">
                  <a href="mailto:hello@fezcode.studio">Ask a question</a>
                </Button>
              </div>
            </section>
          </Flow>
        </Arrive>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="text-sm text-soft">Made by fezcode</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Button asChild variant="link" size="sm">
              <a href="/terms">Terms</a>
            </Button>
            <Button asChild variant="link" size="sm">
              <a href="/privacy">Privacy</a>
            </Button>
            <Button asChild variant="link" size="sm">
              <a href="https://fezcode.com/">fezcode.com</a>
            </Button>
          </nav>
        </div>
      </footer>
    </div>
  );
}
