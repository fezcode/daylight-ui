import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';

const apps = [
  {
    name: 'Urban Tasks',
    description: 'A personal task manager for your day.',
    href: 'https://tasks.fezcode.studio',
    tint: 'bg-terra-tint',
    dot: 'bg-terra',
  },
  {
    name: 'Drops',
    description: 'A file drop between your devices.',
    href: 'https://drops.fezcode.studio',
    tint: 'bg-sage-tint',
    dot: 'bg-sage',
  },
  {
    name: 'Daybranch',
    description: 'Version control for everyday life.',
    href: 'https://daybranch.fezcode.studio',
    tint: 'bg-brass-tint',
    dot: 'bg-brass-deep',
  },
  {
    name: 'Cogas',
    description: 'Game guides, written and published.',
    href: 'https://cogas.fezcode.studio',
    tint: 'bg-indigo-tint',
    dot: 'bg-indigo',
  },
];

export default function NavigationMenuDemo() {
  return (
    <div className="flex w-full max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-tile bg-panel px-5 py-3">
      <a href="https://fezcode.studio" className="font-display text-xl font-bold tracking-display text-ink no-underline">
        fezcode.studio
      </a>
      <NavigationMenu aria-label="Studio">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Apps</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[min(32rem,calc(100vw-3rem))] gap-1 sm:grid-cols-2">
                {apps.map((app) => (
                  <li key={app.name}>
                    <NavigationMenuLink href={app.href} className="flex-row items-start gap-3">
                      <span
                        aria-hidden
                        className={`flex size-9 shrink-0 items-center justify-center rounded-small ${app.tint}`}
                      >
                        <span className={`size-2.5 rounded-full ${app.dot}`} />
                      </span>
                      <span className="grid gap-0.5">
                        <span className="font-semibold">{app.name}</span>
                        <span className="text-sm text-soft">{app.description}</span>
                      </span>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="https://fezcode.studio/guides" active className={navigationMenuTriggerStyle()}>
              Guides
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="https://fezcode.com" className={navigationMenuTriggerStyle()}>
              fezcodex
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}
