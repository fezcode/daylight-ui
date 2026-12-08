import * as React from 'react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  BellIcon,
  CalendarBlankIcon,
  ChartBarIcon,
  CheckSquareIcon,
  FolderSimpleIcon,
  GearIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  SquaresFourIcon,
} from '@phosphor-icons/react';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import { DataTable, DataTableColumnHeader, createDataTableColumnHelper } from '@/components/ui/data-table';
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from '@/components/ui/item';
import { Kbd, KbdGroup } from '@/components/ui/kbd';
import { Logo } from '@/components/ui/mark';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';
import { Stat, StatDelta, StatDescription, StatLabel, StatValue } from '@/components/ui/stat';

/* ------------------------------------------------------------------ data */

type ProjectName = 'Website relaunch' | 'Mobile app' | 'Q1 planning' | 'Hiring';
type Status = 'To do' | 'In progress' | 'Done';

const projects: { name: ProjectName; slug: string; dot: string; badge: 'terra' | 'sage' | 'brass' | 'indigo' }[] = [
  { name: 'Website relaunch', slug: 'website-relaunch', dot: 'text-terra', badge: 'terra' },
  { name: 'Mobile app', slug: 'mobile-app', dot: 'text-sage', badge: 'sage' },
  { name: 'Q1 planning', slug: 'q1-planning', dot: 'text-brass-deep', badge: 'brass' },
  { name: 'Hiring', slug: 'hiring', dot: 'text-indigo', badge: 'indigo' },
];

const projectBadge = Object.fromEntries(projects.map((p) => [p.name, p.badge])) as Record<
  ProjectName,
  (typeof projects)[number]['badge']
>;

const pages = [
  { label: 'Overview', href: '#overview', Icon: SquaresFourIcon, active: true },
  { label: 'Tasks', href: '#tasks', Icon: CheckSquareIcon, badge: 12 },
  { label: 'Projects', href: '#projects', Icon: FolderSimpleIcon },
  { label: 'Calendar', href: '#calendar', Icon: CalendarBlankIcon },
  { label: 'Reports', href: '#reports', Icon: ChartBarIcon },
];

type Task = {
  id: string;
  title: string;
  project: ProjectName;
  status: Status;
  /** ISO date, so it sorts and searches as text. */
  due: string;
  assignee: string;
};

const tasks: Task[] = [
  { id: 't1', title: 'Write the launch announcement', project: 'Website relaunch', status: 'In progress', due: '2026-12-09', assignee: 'Ayşe Demir' },
  { id: 't2', title: 'Compress the hero images', project: 'Website relaunch', status: 'To do', due: '2026-12-11', assignee: 'Selin Kaya' },
  { id: 't3', title: 'Fix the burndown chart on narrow screens', project: 'Mobile app', status: 'To do', due: '2026-12-10', assignee: 'Emre Yıldız' },
  { id: 't4', title: 'Ship the beta to testers', project: 'Mobile app', status: 'In progress', due: '2026-12-12', assignee: 'Emre Yıldız' },
  { id: 't5', title: 'Add recurring tasks to the week view', project: 'Mobile app', status: 'To do', due: '2026-12-18', assignee: 'Ayşe Demir' },
  { id: 't6', title: 'Draft the January roadmap', project: 'Q1 planning', status: 'In progress', due: '2026-12-15', assignee: 'Ayşe Demir' },
  { id: 't7', title: 'Collect budget numbers from each team', project: 'Q1 planning', status: 'Done', due: '2026-12-04', assignee: 'Mert Aydın' },
  { id: 't8', title: 'Book the planning day venue', project: 'Q1 planning', status: 'Done', due: '2026-12-03', assignee: 'Selin Kaya' },
  { id: 't9', title: 'Post the designer job ad', project: 'Hiring', status: 'Done', due: '2026-12-02', assignee: 'Mert Aydın' },
  { id: 't10', title: 'Schedule second interviews', project: 'Hiring', status: 'To do', due: '2026-12-14', assignee: 'Mert Aydın' },
  { id: 't11', title: 'Update the footer links', project: 'Website relaunch', status: 'Done', due: '2026-12-05', assignee: 'Selin Kaya' },
  { id: 't12', title: 'Test sign-in on a slow connection', project: 'Mobile app', status: 'To do', due: '2026-12-08', assignee: 'Emre Yıldız' },
];

const statusDot: Record<Status, string> = {
  Done: 'bg-sage',
  'In progress': 'bg-brass',
  'To do': 'bg-wash-strong',
};

const dueFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });

const helper = createDataTableColumnHelper<Task>();

const columns = helper.columns([
  helper.accessor('title', {
    header: 'Task',
    enableHiding: false,
    cell: (info) => <span className="font-medium">{info.getValue()}</span>,
  }),
  helper.accessor('project', {
    header: 'Project',
    cell: (info) => <Badge variant={projectBadge[info.getValue()]}>{info.getValue()}</Badge>,
  }),
  helper.accessor('status', {
    header: 'Status',
    cell: (info) => (
      <span className="inline-flex items-center gap-2 whitespace-nowrap">
        <span aria-hidden className={`size-2 rounded-full ${statusDot[info.getValue()]}`} />
        {info.getValue()}
      </span>
    ),
  }),
  helper.accessor('assignee', {
    header: 'Owner',
    cell: (info) => <span className="whitespace-nowrap">{info.getValue()}</span>,
  }),
  helper.accessor('due', {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Due" />,
    cell: (info) => (
      <time dateTime={info.getValue()} className="whitespace-nowrap text-soft">
        {dueFormat.format(new Date(`${info.getValue()}T00:00:00`))}
      </time>
    ),
    meta: { label: 'Due' },
  }),
]);

const rowLabel = (task: Task) => `Select ${task.title}`;
const rowId = (task: Task) => task.id;

const tasksPerWeek = [
  { week: 'Oct 19', done: 18 },
  { week: 'Oct 26', done: 16 },
  { week: 'Nov 2', done: 22 },
  { week: 'Nov 9', done: 21 },
  { week: 'Nov 16', done: 26 },
  { week: 'Nov 23', done: 23 },
  { week: 'Nov 30', done: 28 },
  { week: 'Dec 7', done: 31 },
];

const weekConfig = {
  done: { label: 'Tasks done', color: 'var(--terra)' },
} satisfies ChartConfig;

const byProject = [
  { project: 'Website', open: 9 },
  { project: 'Mobile', open: 14 },
  { project: 'Q1 plan', open: 6 },
  { project: 'Hiring', open: 4 },
];

const projectConfig = {
  open: { label: 'Open tasks', color: 'var(--terra)' },
} satisfies ChartConfig;

const activity = [
  { who: 'Selin Kaya', what: 'completed “Update the footer links”', where: 'Website relaunch', when: '12 minutes ago' },
  { who: 'Emre Yıldız', what: 'moved “Ship the beta to testers” to In progress', where: 'Mobile app', when: '40 minutes ago' },
  { who: 'Mert Aydın', what: 'commented on “Schedule second interviews”', where: 'Hiring', when: '1 hour ago' },
  { who: 'Ayşe Demir', what: 'created “Draft the January roadmap”', where: 'Q1 planning', when: 'Yesterday' },
];

const initialNotifications = [
  { id: 'n1', text: 'Emre mentioned you in “Ship the beta to testers”', when: '10 minutes ago' },
  { id: 'n2', text: '“Test sign-in on a slow connection” is due today', when: '1 hour ago' },
  { id: 'n3', text: 'Selin finished 3 tasks in Website relaunch', when: 'Yesterday' },
];

/* ------------------------------------------------------------- sidebar */

/** A sidebar link that also closes the phone sheet when followed. */
function NavLink({
  href,
  label,
  active,
  children,
}: {
  href: string;
  label: string;
  active?: boolean;
  children: React.ReactNode;
}) {
  const { isMobile, setOpenMobile } = useSidebar();
  return (
    <SidebarMenuButton asChild isActive={active} tooltip={label}>
      <a href={href} onClick={() => isMobile && setOpenMobile(false)}>
        {children}
      </a>
    </SidebarMenuButton>
  );
}

function ProjectDot({ className }: { className: string }) {
  // A 20px box like the icons, so the dot lines up in the rail too.
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className}>
      <circle cx="10" cy="10" r="5" fill="currentColor" />
    </svg>
  );
}

function AppSidebar() {
  return (
    <Sidebar aria-label="Urban Tasks" mobileTitle="Urban Tasks navigation">
      <SidebarHeader>
        <Logo markSize={28}>Urban Tasks</Logo>
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label="Main">
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarMenu>
              {pages.map(({ label, href, Icon, active, badge }) => (
                <SidebarMenuItem key={label}>
                  <NavLink href={href} label={label} active={active}>
                    <Icon weight="bold" />
                    <span>{label}</span>
                  </NavLink>
                  {badge ? (
                    <SidebarMenuBadge>
                      {badge}
                      {' '}<span className="sr-only">open</span>
                    </SidebarMenuBadge>
                  ) : null}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarMenu>
              {projects.map((project) => (
                <SidebarMenuItem key={project.slug}>
                  <NavLink href={`#${project.slug}`} label={project.name}>
                    <ProjectDot className={project.dot} />
                    <span>{project.name}</span>
                  </NavLink>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </nav>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <NavLink href="#settings" label="Settings">
              <GearIcon weight="bold" />
              <span>Settings</span>
            </NavLink>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              tooltip="Ayşe Demir"
              className="px-1.5 group-data-[state=collapsed]/sidebar:pr-1.5!"
            >
              <a href="#account">
                <div aria-hidden="true" className="shrink-0">
                  <Avatar size="sm">
                    <AvatarFallback tone="terra">AD</AvatarFallback>
                  </Avatar>
                </div>
                <span>Ayşe Demir</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

/* -------------------------------------------------------------- top bar */

function Notifications() {
  const [items, setItems] = React.useState(initialNotifications);
  const [unread, setUnread] = React.useState(true);
  const titleId = React.useId();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="quiet" size="icon-sm" className="relative rounded-full hover:translate-y-0">
          <BellIcon weight="bold" className="size-[18px]" aria-hidden />
          <span className="sr-only">{unread ? `Notifications, ${items.length} unread` : 'Notifications'}</span>
          {unread ? (
            <span aria-hidden className="absolute top-1.5 right-1.5 size-2 rounded-full bg-terra ring-2 ring-paper" />
          ) : null}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" aria-labelledby={titleId} className="w-[min(22rem,calc(100vw-2rem))] p-0">
        <div className="flex items-center justify-between gap-3 px-5 pt-4 pb-2">
          <h2 id={titleId} className="text-[18px] leading-tight">
            Notifications
          </h2>
          {unread ? (
            <Button variant="link" className="text-sm" onClick={() => setUnread(false)}>
              Mark all as read
            </Button>
          ) : null}
        </div>
        {items.length ? (
          <ul className="grid gap-0.5 px-2 pb-2">
            {items.map((item) => (
              <li key={item.id} className="flex items-start gap-3 rounded-control px-3 py-2.5">
                <span
                  aria-hidden
                  className={`mt-2 size-2 shrink-0 rounded-full ${unread ? 'bg-terra' : 'bg-wash-strong'}`}
                />
                <div className="grid min-w-0 gap-0.5">
                  <p className="text-[15px] leading-snug">{item.text}</p>
                  <p className="text-[13px] text-soft">{item.when}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-5 pb-5 text-sm text-soft">You're all caught up.</p>
        )}
        <div className="border-t border-line px-5 py-3">
          <Button variant="link" className="text-sm" onClick={() => setItems([])}>
            Clear all
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

function TopBar({ onSearch }: { onSearch: () => void }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-2 border-b border-line bg-paper/90 px-3 backdrop-blur sm:gap-3 sm:px-5">
      <SidebarTrigger />
      <Breadcrumb className="min-w-0 flex-1">
        <BreadcrumbList className="flex-nowrap">
          <BreadcrumbItem className="hidden sm:inline-flex">
            <BreadcrumbLink href="#workspace">Studio workspace</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="hidden sm:inline-flex" />
          <BreadcrumbItem className="min-w-0">
            <BreadcrumbPage className="truncate">Overview</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Button
        variant="quiet"
        size="sm"
        aria-keyshortcuts="Control+K Meta+K"
        onClick={onSearch}
        className="rounded-full px-3 hover:translate-y-0 sm:w-56 sm:justify-start"
      >
        <MagnifyingGlassIcon weight="bold" aria-hidden />
        <span className="sr-only sm:not-sr-only sm:font-medium sm:text-soft">Search</span>
        <KbdGroup aria-hidden className="ml-auto hidden md:inline-flex">
          <Kbd>Ctrl</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </Button>
      <Notifications />
    </header>
  );
}

/* ---------------------------------------------------------------- block */

export default function DashboardBlock() {
  const [searchOpen, setSearchOpen] = React.useState(false);
  const tasksHeadingId = React.useId();
  const activityHeadingId = React.useId();

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.shiftKey) return;
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const go = (hash: string) => {
    setSearchOpen(false);
    if (typeof window !== 'undefined') window.location.hash = hash;
  };

  return (
    <SidebarProvider storageKey="urban-tasks-sidebar" data-accent="terra" className="bg-paper text-ink">
      <AppSidebar />
      <SidebarInset>
        <TopBar onSearch={() => setSearchOpen(true)} />

        <div className="grid gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="grid min-w-0 gap-1.5">
              <h1 className="text-[clamp(30px,4vw,40px)] leading-none">Overview</h1>
              <p className="text-[15px] text-soft">Week 50, Sprint 14. Four days left.</p>
            </div>
            <Button>
              <PlusIcon weight="bold" aria-hidden />
              New task
            </Button>
          </div>

          <section aria-label="This week" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Stat tone="terra">
              <StatLabel>Tasks done this week</StatLabel>
              <StatValue>31</StatValue>
              <StatDelta direction="up">8 from last week</StatDelta>
            </Stat>
            <Stat>
              <StatLabel>Overdue</StatLabel>
              <StatValue>4</StatValue>
              <StatDelta direction="down" trend="good">
                2 since Monday
              </StatDelta>
            </Stat>
            <Stat>
              <StatLabel>Focus hours</StatLabel>
              <StatValue>18.5</StatValue>
              <StatDescription>Across 11 focus sessions</StatDescription>
            </Stat>
            <Stat>
              <StatLabel>Burndown</StatLabel>
              <StatValue>62%</StatValue>
              <StatDelta direction="up">6% ahead of plan</StatDelta>
            </Stat>
          </section>

          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="min-w-0 lg:col-span-2">
              <CardHeader>
                <CardTitle asChild>
                  <h2>Tasks done per week</h2>
                </CardTitle>
                <CardDescription>Last eight weeks, all projects</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={weekConfig}
                  title="Tasks done per week"
                  description="Tasks done rose from 18 to 31 a week over the last eight weeks."
                  data={tasksPerWeek}
                  labelKey="week"
                  labelName="Week of"
                  className="aspect-auto h-56 sm:h-64"
                >
                  <AreaChart data={tasksPerWeek} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="week" axisLine={false} tickLine={false} tickMargin={10} minTickGap={16} />
                    <YAxis axisLine={false} tickLine={false} width={28} allowDecimals={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area
                      dataKey="done"
                      type="monotone"
                      stroke="var(--color-done)"
                      strokeWidth={2.5}
                      fill="var(--color-done)"
                      fillOpacity={0.16}
                    />
                  </AreaChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="min-w-0">
              <CardHeader>
                <CardTitle asChild>
                  <h2>Open tasks by project</h2>
                </CardTitle>
                <CardDescription>33 open across four projects</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={projectConfig}
                  title="Open tasks by project"
                  description="Mobile app has the most open tasks with 14; Hiring has the fewest with 4."
                  data={byProject}
                  labelKey="project"
                  labelName="Project"
                  className="aspect-auto h-56 sm:h-64"
                >
                  <BarChart data={byProject} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="project" axisLine={false} tickLine={false} tickMargin={10} />
                    <YAxis axisLine={false} tickLine={false} width={28} allowDecimals={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="open" fill="var(--color-open)" radius={8} maxBarSize={40} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 xl:grid-cols-3">
            <section aria-labelledby={tasksHeadingId} className="grid min-w-0 content-start gap-4 xl:col-span-2">
              <h2 id={tasksHeadingId} className="text-[24px] leading-tight">
                Tasks
              </h2>
              <DataTable
                label="Tasks"
                columns={columns}
                data={tasks}
                getRowId={rowId}
                rowLabel={rowLabel}
                filterLabel="Search tasks"
                filterPlaceholder="Search tasks"
                pageSize={6}
                pageSizeOptions={[6, 12]}
              />
            </section>

            <section aria-labelledby={activityHeadingId} className="grid min-w-0 content-start gap-4">
              <h2 id={activityHeadingId} className="text-[24px] leading-tight">
                Recent activity
              </h2>
              <Card className="py-3">
                <ItemGroup role="list" aria-label="Recent activity" className="px-2">
                  {activity.map((entry) => (
                    <Item key={`${entry.who}-${entry.when}`} role="listitem" size="sm" className="flex-nowrap items-start">
                      <ItemMedia>
                        <Avatar size="sm">
                          <AvatarFallback name={entry.who} />
                        </Avatar>
                      </ItemMedia>
                      <ItemContent>
                        <ItemTitle className="w-auto font-normal">
                          <span>
                            <span className="font-semibold">{entry.who}</span> {entry.what}
                          </span>
                        </ItemTitle>
                        <ItemDescription>
                          {entry.where}, {entry.when}
                        </ItemDescription>
                      </ItemContent>
                    </Item>
                  ))}
                </ItemGroup>
              </Card>
            </section>
          </div>
        </div>
      </SidebarInset>

      <CommandDialog
        open={searchOpen}
        onOpenChange={setSearchOpen}
        title="Search Urban Tasks"
        description="Find a page, a project or an action."
      >
        <CommandInput placeholder="Search pages, projects and actions" />
        <CommandList label="Results">
          <CommandEmpty>Nothing matches that.</CommandEmpty>
          <CommandGroup heading="Pages">
            {pages.map(({ label, href, Icon }) => (
              <CommandItem key={label} value={label} onSelect={() => go(href)}>
                <Icon /> {label}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Projects">
            {projects.map((project) => (
              <CommandItem key={project.slug} value={project.name} onSelect={() => go(`#${project.slug}`)}>
                <ProjectDot className={`${project.dot} size-5`} /> {project.name}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Actions">
            <CommandItem value="New task" onSelect={() => go('#new-task')}>
              <PlusIcon /> New task
            </CommandItem>
            <CommandItem value="Settings" onSelect={() => go('#settings')}>
              <GearIcon /> Settings
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </SidebarProvider>
  );
}
